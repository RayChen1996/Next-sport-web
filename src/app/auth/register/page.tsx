"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (password !== confirm) {
      setError("密碼與確認密碼不相符");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body?.message || "註冊失敗");
      }
      router.push("/auth/login");
    } catch (err: any) {
      setError(err?.message || "發生錯誤");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12">
      <div className="w-full max-w-[520px] rounded-xl bg-white p-6 shadow-md">
        <h1 className="mb-2 text-2xl font-bold">建立帳號</h1>
        <p className="mb-6 text-sm text-gray-500">
          建立新帳號以開始使用所有功能
        </p>

        {error && (
          <div className="mb-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700">名稱</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="mt-1 w-full rounded-md border border-gray-200 bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#C7EFF9]"
              placeholder="顯示名稱"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">
              電子郵件
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="mt-1 w-full rounded-md border border-gray-200 bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#C7EFF9]"
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">密碼</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              className="mt-1 w-full rounded-md border border-gray-200 bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#C7EFF9]"
              placeholder="至少 6 個字元"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">
              確認密碼
            </label>
            <input
              type="password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              required
              minLength={6}
              className="mt-1 w-full rounded-md border border-gray-200 bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#C7EFF9]"
              placeholder="再次輸入密碼"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-md bg-[#C7BEEA] py-2 font-semibold text-black disabled:opacity-60"
          >
            {loading ? "註冊中…" : "註冊"}
          </button>
        </form>

        <div className="mt-4 text-center text-sm text-gray-600">
          已有帳號？
          <button
            onClick={() => router.push("/auth/login")}
            className="ml-2 font-medium text-[#0C6D85]"
          >
            登入
          </button>
        </div>
      </div>
    </main>
  );
}
