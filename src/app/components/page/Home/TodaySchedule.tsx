"use client";
import React, { useState } from "react";

const tabs = ["每日任務", "訓練菜單", "配對組員"];

export default function TodaySchedule() {
  const [active, setActive] = useState(0);
  const [hours, setHours] = useState(5);
  const [minutes, setMinutes] = useState(0);

  const incHours = () => setHours((h) => (h + 1) % 24);
  const decHours = () => setHours((h) => (h - 1 + 24) % 24);
  const incMinutes = () => setMinutes((m) => (m + 1) % 60);
  const decMinutes = () => setMinutes((m) => (m - 1 + 60) % 60);

  const two = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="mx-auto w-full max-w-[1296px] px-4 py-6">
      {/* 手機：tab 橫向；桌面：左側直向 */}
      <div className="md:flex md:items-start md:gap-6">
        {/* 左側 nav（桌面顯示） */}
        <aside className="hidden md:block md:w-1/4">
          <ul className="space-y-3">
            {tabs.map((t, i) => (
              <li key={t}>
                <button
                  onClick={() => setActive(i)}
                  className={`w-full rounded-md px-3 py-2 text-left ${
                    active === i
                      ? "bg-[#DFF6FF] font-semibold text-[#0C6D85]"
                      : "text-[#1E1E1E] hover:bg-gray-100"
                  }`}
                >
                  {t}
                </button>
              </li>
            ))}
          </ul>
        </aside>

        <div className="flex-1">
          {/* 手機 tab */}
          <div className="mb-4 flex gap-2 md:hidden">
            {tabs.map((t, i) => (
              <button
                key={t}
                onClick={() => setActive(i)}
                className={`rounded-full px-3 py-1 text-sm ${
                  active === i
                    ? "bg-[#C7EFF9] font-semibold text-black"
                    : "bg-white text-gray-700 ring-1 ring-gray-200"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {/* 卡片區塊 */}
          <div className="overflow-hidden rounded-lg bg-white shadow-sm md:flex">
            {/* 左側說明/標籤（可擴充） */}
            <div className="hidden md:flex md:w-1/3 md:items-center md:justify-center">
              <nav className="w-full p-6">
                <h3 className="mb-4 text-sm font-medium text-gray-500">
                  目前選單
                </h3>
                <p className="text-sm text-gray-700">{tabs[active]}</p>
              </nav>
            </div>

            {/* 主內容 */}
            <div className="flex w-full flex-col items-center bg-[#FAFAFA] p-6">
              <h1 className="py-2 text-2xl font-bold text-black">
                預計今日運動
              </h1>
              <div className="mb-2 text-sm text-gray-500">Time to work！</div>

              {/* 時間輸入樣式 */}
              <div className="mb-4 flex items-center gap-3">
                <div className="flex flex-col items-center">
                  <div className="mb-2 flex gap-2">
                    <button
                      onClick={incHours}
                      className="h-8 w-8 rounded bg-white ring-1 ring-gray-300"
                      aria-label="增加小時"
                    >
                      ▲
                    </button>
                    <button
                      onClick={incMinutes}
                      className="h-8 w-8 rounded bg-white ring-1 ring-gray-300"
                      aria-label="增加分鐘"
                    >
                      ▲
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="flex h-10 w-10 items-center justify-center rounded-md bg-white text-lg font-semibold ring-1 ring-gray-200">
                      {two(hours)}
                    </span>
                    <span className="text-2xl font-bold">：</span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-md bg-white text-lg font-semibold ring-1 ring-gray-200">
                      {two(minutes)}
                    </span>
                  </div>

                  <div className="mt-2 flex gap-2">
                    <button
                      onClick={decHours}
                      className="h-8 w-8 rounded bg-white ring-1 ring-gray-300"
                      aria-label="減少小時"
                    >
                      ▼
                    </button>
                    <button
                      onClick={decMinutes}
                      className="h-8 w-8 rounded bg-white ring-1 ring-gray-300"
                      aria-label="減少分鐘"
                    >
                      ▼
                    </button>
                  </div>
                </div>
              </div>

              <div className="w-full md:w-1/3">
                <button className="w-full rounded-md bg-[#C7BEEA] py-2 font-semibold text-black">
                  設定
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
