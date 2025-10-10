"use client";
import React from "react";
import Image from "next/image";
import avator from "@/../../public/person.png";
import people from "@/../../public/people.svg";
import message from "@/../../public/message.svg";
import good from "@/../../public/good.svg";

import Active01 from "@/../../public/最新活動01.png";

import { useRouter } from "next/navigation";
import { useHistoryStore } from "@/store/useHistoryStore";

import { Activities } from "@/schema/activities";

type Props = {
  data?: Activities;
  loading?: boolean;
  error?: string | null;
};

export default function TrainingCard({ data, loading, error }: Props) {
  const { push } = useRouter();
  const addHistory = useHistoryStore((s) => s.add);

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-lg bg-white shadow-md">
      <figure className="relative h-44 w-full">
        <Image
          src={data?.image_url ?? Active01}
          alt={data?.title ?? "activity image"}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, 33vw"
        />

        <button
          type="button"
          onClick={() => {
            if (data && data.id) {
              addHistory(data); // persist to localStorage, avoid duplicates, keep last 10
              push(`/Activities/${data.id}`); // 動態導向（以 id）
            } else {
              // fallback: 若沒有 data.id 仍導向一個預設 id 或處理錯誤
              push("/Activities");
            }
          }}
          className="absolute bottom-3 left-1/2 w-11/12 -translate-x-1/2 rounded-md bg-[#C7BEEA] py-2 font-semibold text-black shadow-sm"
        >
          立即參與
        </button>
      </figure>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 overflow-hidden rounded-full ring-1 ring-gray-200">
              <Image src={avator} alt="" width={40} height={40} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-gray-800">
                  {loading ? (
                    <span className="inline-block h-4 w-16 animate-pulse rounded bg-gray-200"></span>
                  ) : error ? (
                    <span className="text-sm text-red-500">{error}</span>
                  ) : (
                    data?.host_id || "匿名"
                  )}
                </span>
                <span className="rounded-md bg-[#C7EFF9] px-2 py-0.5 text-xs font-bold text-black">
                  lv:2
                </span>
              </div>
            </div>
          </div>

          <span className="text-xs text-gray-400">2022-12-31 20:14</span>
        </div>

        <div className="mt-3 flex-1">
          {data?.title ? (
            <h3 className="text-lg font-bold leading-tight text-gray-900 md:text-xl">
              {data.title}
            </h3>
          ) : (
            <div className="mt-1 h-6 w-3/4 animate-pulse rounded bg-gray-200"></div>
          )}

          <p className="mt-2 text-sm text-[#575F9E]"># 爬山 # 健康 # 交友</p>
        </div>

        <div className="mt-4 border-t pt-2">
          <ul className="flex items-center justify-between text-gray-500">
            <li className="flex cursor-pointer items-center gap-2">
              <Image alt="" src={people} width={18} height={18} />
              <span className="text-sm">12</span>
            </li>
            <li className="flex cursor-pointer items-center gap-2">
              <Image alt="" src={message} width={18} height={18} />
              <span className="text-sm">12</span>
            </li>
            <li className="flex cursor-pointer items-center gap-2">
              <Image alt="" src={good} width={18} height={18} />
              <span className="text-sm">12</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
