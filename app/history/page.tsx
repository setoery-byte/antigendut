"use client";

import { useEffect, useState } from "react";
import AppShell from "@/components/AppShell";
import {
  getDailyLog,
  getDatesWithEntries,
  formatDate,
  getCaloriesConsumed,
  getCaloriesBurned,
  getMealIcon,
  getMealLabel,
  seedDemoData,
  type DailyLog,
  type Entry,
} from "@/lib/storage";

export default function HistoryPage() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedLog, setSelectedLog] = useState<DailyLog | null>(null);
  const [datesWithEntries, setDatesWithEntries] = useState<Set<string>>(new Set());
  const [filter, setFilter] = useState<"all" | "food" | "drink" | "exercise">("all");
  const [expandedEntry, setExpandedEntry] = useState<string | null>(null);



  useEffect(() => {
    seedDemoData();
    setDatesWithEntries(getDatesWithEntries());

    // Select today by default
    const today = formatDate(new Date());
    setSelectedDate(today);
    setSelectedLog(getDailyLog(today));
  }, []);



  const handleSelectDate = (dateStr: string) => {
    setSelectedDate(dateStr);
    setSelectedLog(getDailyLog(dateStr));
    setExpandedEntry(null);
  };

  const navigateMonth = (delta: number) => {
    const newMonth = new Date(currentMonth);
    newMonth.setMonth(newMonth.getMonth() + delta);
    setCurrentMonth(newMonth);
  };

  // Calendar generation
  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = formatDate(new Date());

  const calendarDays: (number | null)[] = [];
  // Monday-start: shift Sunday to end
  const startOffset = firstDay === 0 ? 6 : firstDay - 1;
  for (let i = 0; i < startOffset; i++) calendarDays.push(null);
  for (let d = 1; d <= daysInMonth; d++) calendarDays.push(d);

  const filteredEntries = selectedLog
    ? filter === "all"
      ? selectedLog.entries
      : selectedLog.entries.filter((e) => e.type === filter)
    : [];

  return (
    <AppShell title="History">
      <div className="space-y-8">
        {/* Calendar */}
        <section className="bg-surface-container-lowest rounded-3xl p-6 md:p-8 shadow-[0_8px_24px_-12px_rgba(39,23,28,0.04)]">
          {/* Month Navigation */}
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={() => navigateMonth(-1)}
              className="p-2 rounded-full hover:bg-surface-container-high transition-colors"
            >
              <span className="material-symbols-outlined text-on-surface-variant">chevron_left</span>
            </button>
            <h3 className="font-headline text-xl font-semibold text-on-surface">
              {currentMonth.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
            </h3>
            <button
              onClick={() => navigateMonth(1)}
              className="p-2 rounded-full hover:bg-surface-container-high transition-colors"
            >
              <span className="material-symbols-outlined text-on-surface-variant">chevron_right</span>
            </button>
          </div>

          {/* Day Headers */}
          <div className="grid grid-cols-7 gap-1">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
              <div
                key={d}
                className="text-center font-label text-xs text-on-surface-variant/50 font-semibold py-2"
              >
                {d}
              </div>
            ))}

            {/* Calendar Days */}
            {calendarDays.map((day, i) => {
              if (day === null)
                return <div key={`empty-${i}`} className="aspect-square" />;

              const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
              const hasEntries = datesWithEntries.has(dateStr);
              const isSelected = selectedDate === dateStr;
              const isToday = dateStr === today;

              return (
                <button
                  key={dateStr}
                  onClick={() => handleSelectDate(dateStr)}
                  className={`cal-day aspect-square rounded-xl flex flex-col items-center justify-center relative transition-all text-sm font-label font-medium ${
                    isSelected
                      ? "bg-gradient-to-br from-primary to-primary-container text-white shadow-[0_4px_12px_-4px_rgba(185,0,100,0.4)]"
                      : isToday
                      ? "bg-surface-container-high text-primary font-bold"
                      : hasEntries
                      ? "hover:bg-surface-container-high text-on-surface"
                      : "text-on-surface-variant/40 hover:bg-surface-container"
                  }`}
                >
                  {day}
                  {hasEntries && !isSelected && (
                    <div className="absolute bottom-1 w-1.5 h-1.5 rounded-full bg-primary" />
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* Selected Day Detail */}
        {selectedDate && selectedLog && (
          <section>
            {/* Day Header */}
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-headline text-2xl font-bold text-on-surface">
                  {new Date(selectedDate + "T00:00:00").toLocaleDateString("en-US", {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                  })}
                </h3>
                <p className="font-label text-sm text-on-surface-variant mt-1">
                  {getCaloriesConsumed(selectedLog)} consumed • {getCaloriesBurned(selectedLog)} burned
                  {selectedLog.weight ? ` • ${selectedLog.weight} kg` : ""}
                </p>
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
              {(["all", "food", "drink", "exercise"] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-2 rounded-full font-label text-sm font-semibold capitalize transition-all whitespace-nowrap ${
                    filter === f
                      ? "bg-primary text-on-primary"
                      : "bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest"
                  }`}
                >
                  {f === "all" ? `All (${selectedLog.entries.length})` : f}
                </button>
              ))}
            </div>

            {/* Entries */}
            <div className="space-y-3">
              {filteredEntries.length === 0 ? (
                <div className="text-center py-12 bg-surface-container-lowest rounded-3xl text-on-surface-variant/40">
                  <span className="material-symbols-outlined text-5xl mb-3 block">event_busy</span>
                  <p className="font-headline font-medium text-lg">No entries for this day</p>
                </div>
              ) : (
                filteredEntries.map((entry) => (
                  <div
                    key={entry.id}
                    className="detail-entry bg-surface-container-lowest rounded-2xl overflow-hidden shadow-[0_2px_8px_-4px_rgba(39,23,28,0.04)] hover:shadow-[0_4px_16px_-6px_rgba(39,23,28,0.08)] transition-shadow"
                  >
                    <button
                      onClick={() =>
                        setExpandedEntry(expandedEntry === entry.id ? null : entry.id)
                      }
                      className="w-full p-4 flex items-center gap-4"
                    >
                      <div className="w-12 h-12 rounded-2xl bg-surface-container-high flex items-center justify-center text-primary flex-shrink-0 overflow-hidden">
                        {entry.mediaData && entry.mediaType === "image" ? (
                          <img
                            src={entry.mediaData}
                            alt={entry.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <span className="material-symbols-outlined">
                            {getMealIcon(entry.type, entry.mealType)}
                          </span>
                        )}
                      </div>
                      <div className="flex-1 min-w-0 text-left">
                        <h4 className="font-headline font-semibold text-on-surface truncate">
                          {entry.name}
                        </h4>
                        <p className="font-body text-sm text-on-surface-variant">
                          {getMealLabel(entry.type, entry.mealType)} •{" "}
                          {entry.time
                            ? new Date(`2000-01-01T${entry.time}`).toLocaleTimeString("en-US", {
                                hour: "numeric",
                                minute: "2-digit",
                                hour12: true,
                              })
                            : ""}
                        </p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p
                          className={`font-headline font-semibold ${
                            entry.type === "exercise" ? "text-tertiary" : "text-on-surface"
                          }`}
                        >
                          {entry.calories}
                        </p>
                        <p className="font-label text-xs text-on-surface-variant">kcal</p>
                      </div>
                      <span className="material-symbols-outlined text-on-surface-variant/30 flex-shrink-0">
                        {expandedEntry === entry.id ? "expand_less" : "expand_more"}
                      </span>
                    </button>

                    {/* Expanded detail */}
                    {expandedEntry === entry.id && (
                      <div className="px-4 pb-4 space-y-3">
                        {entry.mediaData && (
                          <div className="rounded-xl overflow-hidden">
                            {entry.mediaType === "image" ? (
                              <img
                                src={entry.mediaData}
                                alt={entry.name}
                                className="w-full max-h-64 object-cover"
                              />
                            ) : (
                              <video
                                src={entry.mediaData}
                                className="w-full max-h-64"
                                controls
                              />
                            )}
                          </div>
                        )}
                        {entry.notes && (
                          <p className="font-body text-sm text-on-surface-variant bg-surface-variant/50 rounded-xl p-3">
                            {entry.notes}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </section>
        )}
      </div>
    </AppShell>
  );
}
