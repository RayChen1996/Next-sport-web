import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";

type ActivitiesParams = {
  city?: string; // e.g. "台中市"
  category?: string; // e.g. category id or name
  page?: number;
  limit?: number;
};

export const useActivities = (params?: ActivitiesParams) => {
  return useQuery({
    queryKey: ["activities", params ?? {}],
    queryFn: async () => {
      const q: Record<string, any> = {};

      if (params?.city) {
        // 如果你想做欄位模糊比對（location_address 包含 city）
        q["location_address_like"] = params.city;
        // 或用全文搜尋： q["q"] = params.city;
      }

      if (params?.category) {
        // 如果 category 傳的是 category_id，就直接查 id
        q["category_id"] = params.category;
        // 若前端傳的是類別名稱，改用 category_like 或先 map name -> id
      }

      if (params?.page) {
        q["_page"] = params.page;
      }
      if (params?.limit) {
        q["_limit"] = params.limit;
      }

      const res = await api.get("/activities", { params: q });
      return res.data;
    },
    staleTime: 0,
    refetchOnMount: "always",
  });
};
