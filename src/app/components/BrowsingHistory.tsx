"use client";
import React from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useHistoryStore } from "@/store/useHistoryStore";

export default function BrowsingHistory() {
  const router = useRouter();
  const items = useHistoryStore((s) => s.items);

  if (!items || items.length === 0) {
    return <div className="p-4 text-center text-gray-500">尚未有瀏覽紀錄</div>;
  }

  return (
    <div className="p-4">
      <ul className="flex flex-col gap-3">
        {items.map((it) => (
          <li
            key={it.id}
            className="flex cursor-pointer items-center gap-3 rounded-md p-2 hover:bg-gray-50"
            onClick={() => router.push(`/Activities/${it.id}`)}
          >
            <div className="relative h-12 w-16 flex-shrink-0 overflow-hidden rounded-md bg-gray-100">
              {/* <Image
                src={it.image_url || ""}
                alt={it.title || "activity"}
                fill
                className="object-cover"
              /> */}
            </div>
            <div className="min-w-0">
              <div className="truncate text-sm font-semibold">{it.title}</div>
              <div className="truncate text-xs text-gray-500">
                {it.location_name || it.location_address || ""}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
