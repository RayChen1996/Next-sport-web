"use client";

import React, { useEffect, useState } from "react";
import TrainingCard from "../../GridItem/TrainingCard";
import { useActivities } from "@/hooks/api/useActivities";
import { useRouter, useSearchParams, usePathname } from "next/navigation";

const cities = [
  "台北市",
  "新北市",
  "基隆市",
  "桃園市",
  "新竹市",
  "新竹縣",
  "苗栗縣",
  "台中市",
  "彰化縣",
  "南投縣",
  "雲林縣",
  "嘉義市",
  "嘉義縣",
  "台南市",
  "高雄市",
  "屏東縣",
  "宜蘭縣",
  "花蓮縣",
  "台東縣",
  "澎湖縣",
  "金門縣",
  "連江縣",
];

export default function NewsActive() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  // 從 URL 讀取初始值
  const initialCity = searchParams?.get("city") ?? "";
  const initialCategory = searchParams?.get("category") ?? "";

  const [city, setCity] = useState<string>(initialCity);
  const [category, setCategory] = useState<string>(initialCategory);

  // 當 URL 改變時（例如使用者瀏覽器按回上一頁），同步 state
  useEffect(() => {
    setCity(searchParams?.get("city") ?? "");
    setCategory(searchParams?.get("category") ?? "");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams?.toString()]);

  // 傳入參數給 hook（會在參數變化時 refetch）
  const { data, isLoading, isPending, isError, error } = useActivities({
    city: city || undefined,
    category: category || undefined,
  });

  // 更新 URL（不觸發整頁重新載入）
  const updateUrl = (nextCity: string, nextCategory: string) => {
    const params = new URLSearchParams();
    if (nextCity) params.set("city", nextCity);
    if (nextCategory) params.set("category", nextCategory);
    const q = params.toString();
    router.push(`${pathname}${q ? `?${q}` : ""}#activity`);
  };

  const onChangeCity = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const v = e.target.value;
    setCity(v);
    updateUrl(v, category);
  };

  const onSelectCategory = (c: string) => {
    const next = category === c ? "" : c; // 點同一個 category 代表取消
    setCategory(next);
    updateUrl(city, next);
  };

  const categories = ["羽球", "健身", "爬山", "騎車", "網球"];

  return (
    <section id="activity" className="mx-auto w-full max-w-[1296px] bg-white">
      <div className="m-auto h-fit">
        <h1 className="text-left text-2xl font-bold text-black">最新活動</h1>
        <div className="mt-10 justify-between md:flex">
          <div className="items-center gap-2 md:flex">
            <label className="hidden w-20 md:block">地點</label>
            <select
              value={city}
              onChange={onChangeCity}
              className="select select-bordered w-full border-[#B3B5E8] bg-white"
            >
              <option value="">----</option>
              {cities.map((ct) => (
                <option key={ct} value={ct}>
                  {ct}
                </option>
              ))}
            </select>
          </div>
          <div className="items-center gap-2 md:flex">
            <label className="hidden w-10 md:block">類別</label>

            <ul className="my-3 flex w-full cursor-pointer justify-around gap-2 text-[#1E1E1E] md:justify-start">
              {categories.map((c) => (
                <li key={c}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(c)}
                    className={`rounded-full px-3 py-1 text-sm ${
                      category === c
                        ? "bg-[#C7EFF9] font-semibold text-black"
                        : "bg-white text-gray-700 ring-1 ring-gray-200"
                    }`}
                  >
                    {c}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center">
        <div className="mt-10 grid grid-cols-1 gap-1 gap-x-12 md:grid-cols-2 lg:grid-cols-3">
          {isLoading || isPending ? (
            Array.from({ length: 6 }).map((_, index) => (
              <TrainingCard key={index} loading={isLoading} />
            ))
          ) : isError ? (
            <div className="col-span-full p-6 text-center text-red-500">
              取得活動時發生錯誤：{(error as any)?.message ?? "請稍後再試"}。
            </div>
          ) : Array.isArray(data) && data.length === 0 ? (
            <div className="col-span-full flex flex-col items-center justify-center gap-4 p-8 text-center text-gray-600">
              <div className="text-lg font-medium">查無活動</div>
              <div>沒有符合目前篩選條件的活動。</div>
              <div className="flex gap-2">
                <button
                  className="rounded-md bg-[#C7EFF9] px-4 py-2 font-semibold"
                  onClick={() => {
                    setCity("");
                    setCategory("");
                    updateUrl("", "");
                  }}
                >
                  清除篩選
                </button>
              </div>
            </div>
          ) : (
            data?.map((activity: any) => (
              <TrainingCard
                key={activity.id}
                data={activity}
                loading={isLoading}
              />
            ))
          )}
        </div>
      </div>
    </section>
  );
}
