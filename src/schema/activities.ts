export interface Activities {
  id: string;
  title: string;
  description: string;
  image_url: string;
  category_id: string;
  host_id: string;
  is_private: boolean;
  location_name: string;
  location_address: string;
  latitude: number;
  longitude: number;
  start_time: string; // ISO 8601 format
  end_time: string | null; // ISO 8601 format or null
  created_at: string; // ISO 8601 format
  status: string;
  max_participants: number;
  current_participants: number;
}
/**!SECTION
 * 
 * {
id: "activity3-uuid",
title: "羽球：今晚來一場友誼賽",
description: "新手友善，歡迎一起來流汗！",
image_url: "https://via.placeholder.com/400x300",
start_time: "2024-08-02T18:00:00+08:00",
end_time: "2024-08-02T20:00:00+08:00",
max_participants: 8,
current_participants: 4,
status: "active",
is_private: false,
created_at: "2024-08-01T10:00:00+08:00",
host_id: "user3-uuid",
category_id: "category3-uuid",
location_name: "台中市立體育館",
location_address: "台中市北區英士路100號",
latitude: 24.1614,
longitude: 120.6826
}
 */
