"use client";
import Image from "next/image";
import React, { useEffect, useState, useTransition } from "react";
import { useParams } from "next/navigation";
import avator from "@/../../public/person.png";
import people from "@/../../public/people.svg";
import message from "@/../../public/message.svg";
import good from "@/../../public/good.svg";
import Active01 from "@/../../public/最新活動01.png";
import Active05 from "@/../../public/最新活動05.png";
import BrowsingHistory from "../../components/BrowsingHistory";

type Activity = {
  id: string;
  title?: string;
  description?: string;
  image_url?: string;
  start_time?: string;
  end_time?: string;
  location_name?: string;
  location_address?: string;
  max_participants?: number;
  current_participants?: number;
  host_id?: string;
};

export default function Page() {
  const { id } = useParams();
  const [activity, setActivity] = useState<Activity | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    if (!id) return;
    const fetchActivity = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(
          `https://json-server-vercel-w33n.vercel.app/activities/${id}`,
        );
        if (res.status === 404) {
          setActivity(null);
          setError("查無此活動");
          return;
        }
        if (!res.ok) {
          throw new Error("取得活動失敗");
        }
        const data: Activity = await res.json();
        // 非必要但使用 startTransition 讓 UI 有 isPending 變化
        startTransition(() => {
          setActivity(data);
        });
      } catch (err: any) {
        setError(err?.message ?? "發生錯誤");
      } finally {
        setLoading(false);
      }
    };

    fetchActivity();
  }, [id]);

  const showSkeleton = loading || isPending;

  return (
    <div className="container h-full px-5 md:flex md:justify-around">
      <div className="flex-1">
        {/* Breadcrumb / Profile （保留或改成 skeleton） */}
        <div className="mb-4">
          {showSkeleton ? (
            <div className="h-4 w-60 animate-pulse rounded bg-gray-200"></div>
          ) : (
            <div className="text-sm text-gray-600">
              首頁 / 最新活動 / {activity?.title}
            </div>
          )}
        </div>

        {/* Title */}
        <div className="mb-3">
          {showSkeleton ? (
            <div className="h-8 w-3/4 animate-pulse rounded bg-gray-200"></div>
          ) : (
            <h1 className="text-2xl font-bold text-black">{activity?.title}</h1>
          )}
        </div>

        {/* Meta */}
        <div className="mb-4 flex items-center gap-3 text-sm text-gray-500">
          {showSkeleton ? (
            <>
              <div className="h-6 w-20 animate-pulse rounded bg-gray-200"></div>
              <div className="h-6 w-32 animate-pulse rounded bg-gray-200"></div>
            </>
          ) : (
            <>
              <div>{activity?.start_time?.replace("T", " ") ?? ""}</div>
              <div className="text-gray-400">•</div>
              <div>{activity?.location_name ?? activity?.location_address}</div>
            </>
          )}
        </div>

        {/* Image */}
        <div className="mb-4 w-full overflow-hidden rounded-lg bg-gray-100">
          {showSkeleton ? (
            <div className="h-56 w-full animate-pulse bg-gray-200" />
          ) : (
            <Image
              src={activity?.image_url ?? ""}
              alt={activity?.title ?? "activity"}
              className="w-full object-cover"
              width={100}
              height={260}
            />
          )}
        </div>

        {/* Description */}
        <div className="mb-6">
          {showSkeleton ? (
            <div className="space-y-2">
              <div className="h-4 w-full animate-pulse rounded bg-gray-200"></div>
              <div className="h-4 w-5/6 animate-pulse rounded bg-gray-200"></div>
              <div className="h-4 w-2/3 animate-pulse rounded bg-gray-200"></div>
            </div>
          ) : error ? (
            <div className="text-red-500">{error}</div>
          ) : (
            <p className="leading-relaxed text-gray-700">
              {activity?.description}
            </p>
          )}
        </div>

        {/* Stats & CTA */}
        <div className="mb-6 flex items-center gap-4">
          {showSkeleton ? (
            <>
              <div className="h-10 w-28 animate-pulse rounded bg-gray-200"></div>
              <div className="h-10 w-20 animate-pulse rounded bg-gray-200"></div>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <div className="rounded-md border px-3 py-1">
                  {activity?.current_participants ?? 0} 名
                </div>
                <div className="rounded-md border px-3 py-1">
                  {activity?.max_participants ?? "-"}
                </div>
              </div>

              <button
                className="ml-auto rounded-md bg-[#C7BEEA] px-4 py-2 font-semibold text-black"
                onClick={() => {
                  // 立即報名行為：可導向或呼叫 API
                  // 保持簡單：導向 /Activities/{id}/join
                  window.location.href = `/Activities/${id}`;
                }}
              >
                立即報名
              </button>
            </>
          )}
        </div>

        {/* 更多內容或留言區 */}
        <div>
          {showSkeleton ? (
            <div className="space-y-3">
              <div className="h-4 w-40 animate-pulse rounded bg-gray-200"></div>
              <div className="h-24 w-full animate-pulse rounded bg-gray-200"></div>
            </div>
          ) : (
            <>
              <h3 className="mb-2 font-bold">活動詳情</h3>
              <div className="prose max-w-none text-gray-700">
                <p>{activity?.description}</p>
                <p>
                  地點：
                  {activity?.location_name ?? activity?.location_address}
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* 右側：瀏覽紀錄 */}
      <aside className="mt-8 w-full md:mt-0 md:w-80">
        <h2 className="mb-2 mt-5 font-bold text-black">瀏覽紀錄</h2>
        <BrowsingHistory />
      </aside>
    </div>
  );
}

function RecordItem() {
  return (
    <div className="mb-3 flex gap-2 rounded-md border border-[#BDC0C2] p-3">
      <div>
        <Image className="rounded-md" width={70} alt="" src={Active05} />
      </div>
      <div>
        <div className="text-[#8A8A8Bii]">2022-12-31 20:14</div>
        <div className="text-lg font-bold text-[#1E1E1E]">
          登山：2022最後一天挑戰
        </div>
        <div>
          <ul className="flex gap-2">
            <li className="rounded-md border-2 border-[#575F9E] p-1 text-[#575F9E]">
              15名
            </li>

            <li className="rounded-md border-2 border-[#575F9E] p-1 text-[#575F9E]">
              適新手
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function ChatBoard() {
  return (
    <div className="w-full bg-[#FAFAFA] p-5">
      <div className="flex justify-between">
        <div className="flex items-center gap-2">
          <Image className="rounded-full" src={avator} width={30} alt="" />
          <span className="text-black">Ray</span>
        </div>
        <div>2022-12-31 20:14</div>
      </div>
      <div className="mt-2">
        <p>
          上個月斷食方式加上，勤走公園，以前穿不下的牛仔褲，都穿得下了耶！！
        </p>
      </div>
      <span className="inline-block h-[0.9px] w-full bg-[#DFE4EB]"></span>
    </div>
  );
}

function FeedBack() {
  return (
    <div>
      <h3 className="mb-3 font-bold text-black">留言與評價</h3>
      <div className="rating mb-5">
        <input
          type="radio"
          name="rating-2"
          checked
          className="mask mask-star-2"
        />
        <input type="radio" name="rating-2" className="mask mask-star-2" />
        <input type="radio" name="rating-2" className="mask mask-star-2" />
        <input type="radio" name="rating-2" className="mask mask-star-2" />
        <input type="radio" name="rating-2" className="mask mask-star-2" />
      </div>
    </div>
  );
}

function PostContent() {
  return (
    <div className="w-full">
      <div className="w-full">
        <textarea
          placeholder="請輸入內容"
          className="textarea textarea-bordered textarea-lg w-full bg-[#FAFAFA]"
        ></textarea>
      </div>

      <button type="button" className="btn btn-outline">
        發佈
      </button>
    </div>
  );
}

function DisplayProfile() {
  return (
    <h2 className="card-title mb-5">
      <Image className="rounded-full" src={avator} width={30} alt="" />
      <span className="text-black">Ray</span>

      <div className="badge rounded-md border-none bg-[#C7EFF9] font-bold text-black">
        lv:2
      </div>
      <div className="text-sm">台中人 45歲</div>
    </h2>
  );
}

function BreadCrumb() {
  return (
    <div className="breadcrumbs mb-5 text-sm">
      <ul>
        <li>
          <a>首頁</a>
        </li>
        <li>
          <a>最新活動</a>
        </li>
        <li>登山：2022最後一天挑戰台中大坑9號</li>
      </ul>
    </div>
  );
}
