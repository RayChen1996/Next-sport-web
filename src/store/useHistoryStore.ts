import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { Activities } from "@/schema/activities";

type HistoryState = {
  items: Activities[];
  add: (activity: Activities) => void;
  clear: () => void;
};

export const useHistoryStore = create<HistoryState>()(
  // 加上泛型以讓 set/get 有正確型別
  persist<HistoryState>(
    (set, get) => ({
      items: [],
      add: (activity: Activities) => {
        if (!activity || !activity.id) return;
        const current = get().items;
        // remove existing same id
        const filtered = current.filter((it) => it.id !== activity.id);
        // add front
        const next = [activity, ...filtered].slice(0, 10); // keep max 10
        set({ items: next });
      },
      clear: () => set({ items: [] }),
    }),
    {
      name: "browsing_history",
      // 使用 createJSONStorage 回傳正確的 storage 類型
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
