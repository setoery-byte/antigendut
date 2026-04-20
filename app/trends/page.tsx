"use client";

import { useEffect, useState } from "react";
import AppShell from "@/components/AppShell";
import {
  getEntriesByDateRange,
  getWeightHistory,
  formatDate,
  getCaloriesConsumed,
  getCaloriesBurned,
  seedDemoData,
  type DailyLog,
} from "@/lib/storage";

type Period = "7d" | "14d" | "30d";

export default function TrendsPage() {
  const [period, setPeriod] = useState<Period>("7d");
  const [logs, setLogs] = useState<DailyLog[]>([]);
  const [weightHistory, setWeightHistory] = useState<{ date: string; weight: number }[]>([]);


  const getDays = (p: Period) => {
    switch (p) {
      case "7d": return 7;
      case "14d": return 14;
      case "30d": return 30;
    }
  };

  useEffect(() => {
    seedDemoData();
  }, []);

  useEffect(() => {
    const days = getDays(period);
    const end = new Date();
    const start = new Date();
    start.setDate(start.getDate() - days + 1);

    const rangeLogs = getEntriesByDateRange(formatDate(start), formatDate(end));
    setLogs(rangeLogs);
    setWeightHistory(getWeightHistory(days));
  }, [period]);



  // Calculate stats
  const totalConsumed = logs.reduce((sum, l) => sum + getCaloriesConsumed(l), 0);
  const totalBurned = logs.reduce((sum, l) => sum + getCaloriesBurned(l), 0);
  const avgConsumed = logs.length > 0 ? Math.round(totalConsumed / logs.length) : 0;
  const avgBurned = logs.length > 0 ? Math.round(totalBurned / logs.length) : 0;
  const totalEntries = logs.reduce((sum, l) => sum + l.entries.length, 0);

  // Weight change
  const weightChange =
    weightHistory.length >= 2
      ? weightHistory[weightHistory.length - 1].weight - weightHistory[0].weight
      : 0;

  // Calorie chart data
  const calorieData = logs.map((l) => ({
    date: l.date,
    consumed: getCaloriesConsumed(l),
    burned: getCaloriesBurned(l),
  }));
  const maxCalorie = Math.max(
    ...calorieData.map((d) => Math.max(d.consumed, d.burned)),
    1
  );

  // Weight chart data
  const maxWeight = weightHistory.length > 0 ? Math.max(...weightHistory.map((w) => w.weight)) : 0;
  const minWeight = weightHistory.length > 0 ? Math.min(...weightHistory.map((w) => w.weight)) : 0;
  const weightRange = maxWeight - minWeight || 1;

  return (
    <AppShell title="Trends">
      <div className="space-y-8">
        {/* Period Toggle */}
        <div className="flex items-center justify-between">
          <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight text-on-surface">
            Your Progress
          </h2>
          <div className="flex bg-surface-container-high rounded-full p-1">
            {(["7d", "14d", "30d"] as Period[]).map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={`px-4 py-2 rounded-full font-label text-sm font-semibold transition-all ${
                  period === p
                    ? "bg-primary text-on-primary shadow-sm"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                {p === "7d" ? "7 Days" : p === "14d" ? "14 Days" : "30 Days"}
              </button>
            ))}
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="trend-card bg-surface-container-lowest rounded-2xl p-5 shadow-[0_4px_16px_-8px_rgba(39,23,28,0.04)]">
            <div className="flex items-center gap-2 mb-3">
              <span className="material-symbols-outlined text-primary text-xl">local_fire_department</span>
              <span className="font-label text-sm text-on-surface-variant">Avg Intake</span>
            </div>
            <p className="font-headline text-2xl font-bold text-on-surface">{avgConsumed}</p>
            <p className="font-label text-xs text-on-surface-variant">kcal/day</p>
          </div>

          <div className="trend-card bg-surface-container-lowest rounded-2xl p-5 shadow-[0_4px_16px_-8px_rgba(39,23,28,0.04)]">
            <div className="flex items-center gap-2 mb-3">
              <span className="material-symbols-outlined text-tertiary text-xl">fitness_center</span>
              <span className="font-label text-sm text-on-surface-variant">Avg Burned</span>
            </div>
            <p className="font-headline text-2xl font-bold text-tertiary">{avgBurned}</p>
            <p className="font-label text-xs text-on-surface-variant">kcal/day</p>
          </div>

          <div className="trend-card bg-surface-container-lowest rounded-2xl p-5 shadow-[0_4px_16px_-8px_rgba(39,23,28,0.04)]">
            <div className="flex items-center gap-2 mb-3">
              <span className="material-symbols-outlined text-secondary text-xl">monitor_weight</span>
              <span className="font-label text-sm text-on-surface-variant">Weight Change</span>
            </div>
            <p className={`font-headline text-2xl font-bold ${weightChange <= 0 ? "text-tertiary" : "text-error"}`}>
              {weightChange > 0 ? "+" : ""}{weightChange.toFixed(1)}
            </p>
            <p className="font-label text-xs text-on-surface-variant">kg</p>
          </div>

          <div className="trend-card bg-surface-container-lowest rounded-2xl p-5 shadow-[0_4px_16px_-8px_rgba(39,23,28,0.04)]">
            <div className="flex items-center gap-2 mb-3">
              <span className="material-symbols-outlined text-primary text-xl">edit_note</span>
              <span className="font-label text-sm text-on-surface-variant">Total Entries</span>
            </div>
            <p className="font-headline text-2xl font-bold text-on-surface">{totalEntries}</p>
            <p className="font-label text-xs text-on-surface-variant">logged</p>
          </div>
        </div>

        {/* Calorie Chart */}
        <section className="trend-card bg-surface-container-lowest rounded-3xl p-6 md:p-8 shadow-[0_8px_24px_-12px_rgba(39,23,28,0.04)]">
          <h3 className="font-headline text-lg font-semibold text-on-surface mb-2">
            Calorie Intake vs. Burned
          </h3>
          <p className="font-label text-sm text-on-surface-variant mb-6">
            Daily comparison over {getDays(period)} days
          </p>

          <div className="flex items-end gap-1 md:gap-2 min-h-[200px] md:min-h-[250px]">
            {calorieData.map((d, i) => (
              <div key={d.date} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full flex gap-0.5 items-end h-[180px] md:h-[220px]">
                  {/* Consumed bar */}
                  <div
                    className="chart-bar flex-1 bg-gradient-to-t from-primary to-primary-container/80 rounded-t-md min-h-[2px]"
                    style={{ height: `${(d.consumed / maxCalorie) * 100}%` }}
                    title={`Consumed: ${d.consumed} kcal`}
                  />
                  {/* Burned bar */}
                  <div
                    className="chart-bar flex-1 bg-gradient-to-t from-tertiary to-tertiary-fixed-dim/80 rounded-t-md min-h-[2px]"
                    style={{ height: `${(d.burned / maxCalorie) * 100}%` }}
                    title={`Burned: ${d.burned} kcal`}
                  />
                </div>
                {calorieData.length <= 14 && (
                  <span className="font-label text-[9px] md:text-[10px] text-on-surface-variant/50 mt-1">
                    {new Date(d.date + "T00:00:00").toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                )}
              </div>
            ))}
          </div>

          {/* Legend */}
          <div className="flex gap-6 mt-4 justify-center">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm bg-primary" />
              <span className="font-label text-xs text-on-surface-variant">Consumed</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm bg-tertiary" />
              <span className="font-label text-xs text-on-surface-variant">Burned</span>
            </div>
          </div>
        </section>

        {/* Weight Trend */}
        <section className="trend-card bg-surface-container-lowest rounded-3xl p-6 md:p-8 shadow-[0_8px_24px_-12px_rgba(39,23,28,0.04)]">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-headline text-lg font-semibold text-on-surface mb-1">
                Weight Trend
              </h3>
              <p className="font-label text-sm text-on-surface-variant">
                {weightHistory.length > 0
                  ? `${weightHistory[0].weight.toFixed(1)} kg → ${weightHistory[weightHistory.length - 1].weight.toFixed(1)} kg`
                  : "No weight data"}
              </p>
            </div>
            {weightChange !== 0 && (
              <span
                className={`inline-flex items-center font-label text-sm font-semibold px-3 py-1.5 rounded-full ${
                  weightChange < 0
                    ? "text-tertiary bg-tertiary-fixed/20"
                    : "text-error bg-error-container/40"
                }`}
              >
                <span className="material-symbols-outlined text-[16px] mr-1">
                  {weightChange < 0 ? "trending_down" : "trending_up"}
                </span>
                {Math.abs(weightChange).toFixed(1)} kg
              </span>
            )}
          </div>

          {/* Weight Line Chart (using dots + connecting area) */}
          {weightHistory.length > 0 ? (
            <div className="relative min-h-[200px] flex items-end">
              <svg
                viewBox={`0 0 ${weightHistory.length * 60} 200`}
                className="w-full h-[200px]"
                preserveAspectRatio="none"
              >
                {/* Area fill */}
                <defs>
                  <linearGradient id="weightGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#B90064" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#B90064" stopOpacity="0.02" />
                  </linearGradient>
                </defs>
                <path
                  d={
                    `M 0 ${200 - ((weightHistory[0].weight - minWeight) / weightRange) * 160 - 20} ` +
                    weightHistory
                      .map(
                        (w, i) =>
                          `L ${i * 60 + 30} ${200 - ((w.weight - minWeight) / weightRange) * 160 - 20}`
                      )
                      .join(" ") +
                    ` L ${(weightHistory.length - 1) * 60 + 30} 200 L 0 200 Z`
                  }
                  fill="url(#weightGrad)"
                />
                {/* Line */}
                <polyline
                  points={weightHistory
                    .map(
                      (w, i) =>
                        `${i * 60 + 30},${200 - ((w.weight - minWeight) / weightRange) * 160 - 20}`
                    )
                    .join(" ")}
                  fill="none"
                  stroke="#B90064"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Dots */}
                {weightHistory.map((w, i) => (
                  <circle
                    key={i}
                    className="weight-dot"
                    cx={i * 60 + 30}
                    cy={200 - ((w.weight - minWeight) / weightRange) * 160 - 20}
                    r="5"
                    fill="#E6007E"
                    stroke="white"
                    strokeWidth="2"
                  />
                ))}
              </svg>

              {/* X-axis labels */}
              <div
                className="absolute bottom-0 left-0 right-0 flex justify-between px-2"
                style={{ transform: "translateY(20px)" }}
              >
                {weightHistory.map((w, i) => (
                  <span
                    key={i}
                    className="font-label text-[9px] md:text-[10px] text-on-surface-variant/50 text-center"
                    style={{ width: "60px" }}
                  >
                    {new Date(w.date + "T00:00:00").toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-on-surface-variant/40">
              <span className="material-symbols-outlined text-5xl mb-3 block">monitoring</span>
              <p className="font-headline font-medium text-lg">No weight data yet</p>
              <p className="font-body text-sm mt-1">Log your weight daily to see trends</p>
            </div>
          )}
        </section>
      </div>
    </AppShell>
  );
}
