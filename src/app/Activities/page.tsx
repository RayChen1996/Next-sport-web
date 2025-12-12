"use client";

import React, { useMemo, useState } from "react";

type EventCategory = "all" | "cardio" | "skill" | "strength" | "rest";

type CalendarEvent = {
  date: string;
  title: string;
  type: string;
  category: EventCategory;
  location: string;
  time: string;
  intensity: "低強度" | "中等" | "高強度";
  notes?: string;
  status?: "預定" | "完成" | "取消";
};

const initialEvents: CalendarEvent[] = [
  {
    date: "2025-02-11",
    title: "晨間路跑 5K",
    type: "路跑",
    category: "cardio",
    location: "大安森林公園",
    time: "06:30 - 07:30",
    intensity: "中等",
    notes: "以均速為主，測心率穩定度",
    status: "完成",
  },
  {
    date: "2025-02-11",
    title: "伸展與放鬆",
    type: "恢復",
    category: "rest",
    location: "宿舍客廳",
    time: "21:00 - 21:20",
    intensity: "低強度",
    notes: "泡棉滾筒放鬆腿部",
    status: "預定",
  },
  {
    date: "2025-02-12",
    title: "羽球步伐與殺球",
    type: "技巧訓練",
    category: "skill",
    location: "內湖運動中心",
    time: "19:00 - 21:00",
    intensity: "中等",
    notes: "與球友配對對練，專注前三步",
    status: "預定",
  },
  {
    date: "2025-02-13",
    title: "體能循環訓練",
    type: "肌力/心肺",
    category: "strength",
    location: "健身房",
    time: "18:30 - 19:30",
    intensity: "高強度",
    notes: "壺鈴擺盪、TRX 划船、波比 3 組",
    status: "預定",
  },
  {
    date: "2025-02-15",
    title: "登山健行 12km",
    type: "戶外",
    category: "cardio",
    location: "象山-虎山步道",
    time: "07:30 - 12:00",
    intensity: "中等",
    notes: "帶水袋與簡易補給，記得防曬",
    status: "預定",
  },
  {
    date: "2025-02-16",
    title: "瑜珈與核心穩定",
    type: "恢復",
    category: "rest",
    location: "線上課程",
    time: "20:00 - 20:45",
    intensity: "低強度",
    notes: "專注呼吸與髖關節放鬆",
    status: "預定",
  },
  {
    date: "2025-02-18",
    title: "三對三友誼賽",
    type: "籃球",
    category: "cardio",
    location: "松山國小戶外場",
    time: "19:00 - 20:30",
    intensity: "中等",
    notes: "留意膝蓋保護，賽後做冰敷",
    status: "預定",
  },
  {
    date: "2025-02-20",
    title: "深蹲/硬舉主訓",
    type: "重量訓練",
    category: "strength",
    location: "健身房",
    time: "18:00 - 19:15",
    intensity: "高強度",
    notes: "專注動作深度與腰背穩定",
    status: "預定",
  },
  {
    date: "2025-02-23",
    title: "城市慢跑 8K",
    type: "路跑",
    category: "cardio",
    location: "河濱公園",
    time: "07:00 - 08:10",
    intensity: "中等",
    notes: "結尾 4 x 200m 加速",
    status: "預定",
  },
  {
    date: "2025-02-25",
    title: "桌球社團聚會",
    type: "技巧練習",
    category: "skill",
    location: "運動中心桌球室",
    time: "19:30 - 21:00",
    intensity: "低強度",
    status: "預定",
  },
];

const categoryLabels: Record<EventCategory, string> = {
  all: "全部",
  cardio: "心肺/跑步",
  skill: "技巧/球類",
  strength: "肌力/重訓",
  rest: "恢復/拉伸",
};

const intensityColor: Record<CalendarEvent["intensity"], string> = {
  低強度: "bg-emerald-100 text-emerald-700",
  中等: "bg-amber-100 text-amber-700",
  高強度: "bg-rose-100 text-rose-700",
};

const statusColor: Record<NonNullable<CalendarEvent["status"]>, string> = {
  預定: "bg-sky-100 text-sky-700",
  完成: "bg-emerald-100 text-emerald-700",
  取消: "bg-gray-200 text-gray-700",
};

const weekday = ["日", "一", "二", "三", "四", "五", "六"];

const formatDate = (date: Date) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
};

const getMonthMatrix = (year: number, month: number) => {
  const firstDay = new Date(year, month, 1);
  const startOffset = firstDay.getDay();
  const startDate = new Date(year, month, 1 - startOffset);

  return Array.from({ length: 42 }, (_, i) => {
    const cellDate = new Date(startDate);
    cellDate.setDate(startDate.getDate() + i);
    return cellDate;
  });
};

const parseDate = (date: string) => {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(y, m - 1, d);
};

const timeValue = (timeRange: string) => Number(timeRange.split(":")[0]);

const eventSorter = (a: CalendarEvent, b: CalendarEvent) => {
  const dateDiff = parseDate(a.date).getTime() - parseDate(b.date).getTime();
  if (dateDiff !== 0) return dateDiff;
  return timeValue(a.time) - timeValue(b.time);
};

export default function ActivitiesCalendar() {
  const today = useMemo(() => new Date(), []);
  const [monthCursor, setMonthCursor] = useState(() => {
    const base = new Date();
    return new Date(base.getFullYear(), base.getMonth(), 1);
  });
  const [selectedDate, setSelectedDate] = useState(() => formatDate(new Date()));
  const [category, setCategory] = useState<EventCategory>("all");

  const monthCells = useMemo(
    () => getMonthMatrix(monthCursor.getFullYear(), monthCursor.getMonth()),
    [monthCursor]
  );

  const filteredEvents = useMemo(() => {
    return initialEvents.filter((event) =>
      category === "all" ? true : event.category === category
    );
  }, [category]);

  const eventsByDate = useMemo(() => {
    return filteredEvents.reduce<Record<string, CalendarEvent[]>>((acc, ev) => {
      acc[ev.date] = acc[ev.date] ? [...acc[ev.date], ev] : [ev];
      return acc;
    }, {});
  }, [filteredEvents]);

  const monthEvents = useMemo(() => {
    return filteredEvents
      .filter((ev) => {
        const d = parseDate(ev.date);
        return (
          d.getFullYear() === monthCursor.getFullYear() &&
          d.getMonth() === monthCursor.getMonth()
        );
      })
      .sort(eventSorter);
  }, [filteredEvents, monthCursor]);

  const selectedEvents = useMemo(() => {
    return [...(eventsByDate[selectedDate] ?? [])].sort(eventSorter);
  }, [eventsByDate, selectedDate]);

  const handleMonthChange = (delta: number) => {
    setMonthCursor((prev) => new Date(prev.getFullYear(), prev.getMonth() + delta, 1));
  };

  const isToday = (date: Date) => formatDate(date) === formatDate(today);
  const isCurrentMonth = (date: Date) =>
    date.getFullYear() === monthCursor.getFullYear() &&
    date.getMonth() === monthCursor.getMonth();

  const monthTitle = `${monthCursor.toLocaleString("zh-TW", { month: "long" })} ${monthCursor.getFullYear()}`;

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F4F7FB] via-white to-white">
      <section className="mx-auto w-full max-w-[1200px] px-4 pb-10 pt-12 md:pt-16">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-700">Activity Planner</p>
            <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">運動行事曆</h1>
            <p className="text-sm text-gray-600 md:text-base">
              追蹤訓練、恢復與球隊聚會，手機與桌面皆有舒適的瀏覽體驗。
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-white px-3 py-2 shadow-sm ring-1 ring-gray-100">
            <span className="hidden text-sm font-medium text-gray-700 md:inline">新增行程</span>
            <button className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-500 text-lg font-bold text-white shadow-md transition hover:scale-105 hover:bg-sky-600" aria-label="新增行程">
              +
            </button>
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-[1200px] grid-cols-1 gap-6 px-4 pb-16 lg:grid-cols-2">
        {/* Activity list card */}
        <div className="rounded-3xl bg-white p-4 shadow-lg ring-1 ring-gray-100 md:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gray-500">Your Activities</p>
              <h2 className="text-2xl font-bold text-gray-900">本月行程</h2>
              <p className="text-sm text-gray-500">Upcoming events for {monthTitle}</p>
            </div>
            <div className="flex items-center gap-2 rounded-full bg-gray-100 px-2 py-1 text-sm font-semibold text-gray-700">
              <button
                onClick={() => handleMonthChange(-1)}
                className="flex h-9 w-9 items-center justify-center rounded-full transition hover:bg-white hover:shadow"
                aria-label="前一個月"
              >
                ←
              </button>
              <div className="rounded-full bg-white px-3 py-1 text-sm font-semibold text-gray-800 shadow-inner">
                {monthCursor.toLocaleString("zh-TW", { month: "long" })}
              </div>
              <button
                onClick={() => handleMonthChange(1)}
                className="flex h-9 w-9 items-center justify-center rounded-full transition hover:bg-white hover:shadow"
                aria-label="下一個月"
              >
                →
              </button>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2 text-sm">
            {Object.entries(categoryLabels).map(([key, label]) => (
              <button
                key={key}
                onClick={() => setCategory(key as EventCategory)}
                className={`rounded-full px-3 py-1 transition ${
                  category === key
                    ? "bg-sky-100 text-sky-800 ring-1 ring-sky-200"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="mt-4 flex flex-col gap-3">
            {monthEvents.length === 0 && (
              <div className="rounded-2xl border border-dashed border-gray-200 bg-gray-50 px-4 py-6 text-center text-sm text-gray-500">
                本月尚無行程，按下「＋」新增訓練吧！
              </div>
            )}

            {monthEvents.map((event) => {
              const eventDate = parseDate(event.date);
              const isSelected = selectedDate === event.date;
              return (
                <button
                  key={`${event.title}-${event.time}-${event.date}`}
                  onClick={() => setSelectedDate(event.date)}
                  className={`flex w-full items-center gap-4 rounded-2xl border px-4 py-3 text-left transition hover:-translate-y-[1px] hover:shadow ${
                    isSelected ? "border-sky-200 bg-sky-50" : "border-gray-100 bg-white"
                  }`}
                >
                  <div className="flex h-14 w-14 flex-col items-center justify-center rounded-2xl bg-gray-50 text-sm font-semibold text-gray-700">
                    <span className="text-xs text-gray-500">
                      {eventDate.toLocaleString("zh-TW", { weekday: "short" })}
                    </span>
                    <span className="text-xl text-gray-900">{eventDate.getDate()}</span>
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="text-base font-semibold text-gray-900">{event.title}</div>
                      <div className="flex items-center gap-2 text-xs">
                        <span className={`rounded-full px-2 py-1 ${statusColor[event.status ?? "預定"]}`}>
                          {event.status ?? "預定"}
                        </span>
                        <span className={`rounded-full px-2 py-1 ${intensityColor[event.intensity]}`}>
                          {event.intensity}
                        </span>
                      </div>
                    </div>
                    <div className="text-xs text-gray-600">
                      {event.type} · {event.location}
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500">
                      <span className="rounded-full bg-gray-100 px-3 py-1">{event.time}</span>
                      <span className="rounded-full bg-gray-100 px-3 py-1">{categoryLabels[event.category]}</span>
                    </div>
                  </div>
                  <div className="self-start text-sm font-semibold text-sky-600">點擊查看</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Calendar view */}
        <div className="space-y-4">
          <div className="rounded-3xl bg-white p-4 shadow-lg ring-1 ring-gray-100 md:p-6">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gray-500">Calendar</p>
                <h2 className="text-2xl font-bold text-gray-900">月曆檢視</h2>
                <p className="text-sm text-gray-500">點選日期查看當日行程</p>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <span className="flex h-3 w-3 rounded-full bg-emerald-400" /> 今天
                <span className="flex h-3 w-3 rounded-full bg-sky-400" /> 有排程
              </div>
            </div>

            <div className="mt-4 grid grid-cols-7 rounded-2xl bg-[#F8FAFC] px-3 py-2 text-center text-xs font-semibold text-gray-500 md:px-6 md:text-sm">
              {weekday.map((d) => (
                <div key={d} className="py-2">
                  {d}
                </div>
              ))}
            </div>

            <div className="mt-2 grid grid-cols-7 gap-2 md:gap-3">
              {monthCells.map((date) => {
                const dateKey = formatDate(date);
                const events = eventsByDate[dateKey];
                const hasEvents = Boolean(events?.length);
                const disabled = !isCurrentMonth(date);

                return (
                  <button
                    key={dateKey}
                    onClick={() => setSelectedDate(dateKey)}
                    className={`flex min-h-[88px] flex-col items-start rounded-2xl border p-2 text-left transition hover:-translate-y-[1px] hover:shadow ${
                      disabled ? "bg-gray-50 text-gray-400" : "bg-white text-gray-800"
                    } ${
                      selectedDate === dateKey
                        ? "border-sky-300 ring-2 ring-sky-200"
                        : "border-gray-200"
                    } ${hasEvents ? "shadow-[0_6px_14px_rgba(12,109,133,0.09)]" : ""}`}
                  >
                    <div className="flex w-full items-center justify-between text-sm font-semibold">
                      <span>{date.getDate()}</span>
                      <span
                        className={`flex h-6 w-6 items-center justify-center rounded-full text-xs ${
                          isToday(date) ? "bg-emerald-100 text-emerald-700" : ""
                        }`}
                      >
                        {isToday(date) ? "今" : ""}
                      </span>
                    </div>
                    {hasEvents && (
                      <div className="mt-2 space-y-1">
                        {events?.slice(0, 2).map((ev) => (
                          <div
                            key={ev.title + ev.time}
                            className="flex items-center gap-2 rounded-lg bg-sky-50 px-2 py-1 text-[11px] text-sky-900"
                          >
                            <span className="h-2 w-2 rounded-full bg-sky-500" />
                            <span className="truncate">{ev.title}</span>
                          </div>
                        ))}
                        {events && events.length > 2 && (
                          <div className="text-[11px] text-gray-500">+ {events.length - 2} 項</div>
                        )}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-gray-100">
            <div className="border-b px-4 py-3 md:px-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-gray-500">Activities for</p>
                  <h3 className="text-xl font-bold text-gray-900">
                    {selectedDate.replaceAll("-", "/")} · {weekday[new Date(selectedDate).getDay()]}曜
                  </h3>
                </div>
                <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700">
                  {selectedEvents.length} 個安排
                </span>
              </div>
            </div>

            <div className="space-y-3 px-4 py-4 md:px-6">
              {selectedEvents.length === 0 && (
                <div className="rounded-2xl border border-dashed border-gray-200 bg-gray-50 px-4 py-5 text-center text-sm text-gray-500">
                  今天沒有安排，記得留點空檔伸展或散步。
                </div>
              )}

              {selectedEvents.map((event) => (
                <div
                  key={`${event.title}-${event.time}`}
                  className="flex flex-col gap-3 rounded-2xl border border-gray-100 bg-gradient-to-r from-white to-sky-50 px-4 py-3 shadow-sm md:flex-row md:items-center md:justify-between"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-base font-semibold text-gray-900">{event.title}</span>
                      <span className={`rounded-full px-2 py-1 text-xs ${statusColor[event.status ?? "預定"]}`}>
                        {event.status ?? "預定"}
                      </span>
                      <span className={`rounded-full px-2 py-1 text-xs ${intensityColor[event.intensity]}`}>
                        {event.intensity}
                      </span>
                    </div>
                    <div className="text-sm text-gray-700">
                      {event.type} · {event.location}
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-gray-600">
                      <span className="rounded-full bg-white px-3 py-1 shadow-inner">{event.time}</span>
                      <span className="rounded-full bg-white px-3 py-1 shadow-inner">
                        類別：{categoryLabels[event.category]}
                      </span>
                    </div>
                    {event.notes && <p className="text-sm text-gray-600">備註：{event.notes}</p>}
                  </div>
                  <div className="flex items-center gap-3 text-xs text-gray-500">
                    <div className="flex items-center gap-2 rounded-xl bg-gray-100 px-3 py-2">
                      <span className="flex h-2.5 w-2.5 rounded-full bg-sky-500" /> Going
                    </div>
                    <div className="flex items-center gap-2 rounded-xl bg-gray-100 px-3 py-2">
                      <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500" /> Invited
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
