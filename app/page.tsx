"use client";

import { useEffect, useState } from "react";
import AppShell from "@/components/AppShell";
import CalorieHero from "@/components/CalorieHero";
import MacrosCard from "@/components/MacrosCard";
import RecentEntries from "@/components/RecentEntries";
import WeightProgress from "@/components/WeightProgress";
import {
  getDailyLog,
  getCaloriesConsumed,
  getCaloriesBurned,
  getCaloriesRemaining,
  getGreeting,
  formatDate,
  formatDisplayDate,
  getSettings,
  getWeightHistory,
  seedDemoData,
  type DailyLog,
  type AppSettings,
} from "@/lib/storage";

export default function DashboardPage() {
  const [log, setLog] = useState<DailyLog | null>(null);
  const [settings, setSettings] = useState<AppSettings | null>(null);
  const [weightData, setWeightData] = useState<number[]>([]);
  const [weeklyChange, setWeeklyChange] = useState(0);
  const [greeting, setGreeting] = useState("");
  const [displayDate, setDisplayDate] = useState("");

  useEffect(() => {
    seedDemoData();

    const now = new Date();
    setGreeting(getGreeting());
    setDisplayDate(formatDisplayDate(now));

    const today = formatDate(now);
    const todayLog = getDailyLog(today);
    const appSettings = getSettings();
    setLog(todayLog);
    setSettings(appSettings);

    const history = getWeightHistory(7);
    const weights = history.map((h) => h.weight);
    while (weights.length < 7) weights.unshift(0);
    setWeightData(weights);

    if (history.length >= 2) {
      setWeeklyChange(history[history.length - 1].weight - history[0].weight);
    }
  }, []);

  if (!log || !settings) {
    return (
      <AppShell title="Dashboard">
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent animate-spin" />
        </div>
      </AppShell>
    );
  }

  const consumed = getCaloriesConsumed(log);
  const burned = getCaloriesBurned(log);
  const remaining = getCaloriesRemaining(log);

  const moodMap: Record<string, { label: string; icon: string }> = {
    energized: { label: "High Energy", icon: "sentiment_very_satisfied" },
    good: { label: "Feeling Good", icon: "sentiment_satisfied" },
    neutral: { label: "Neutral", icon: "sentiment_neutral" },
    tired: { label: "Low Energy", icon: "sentiment_dissatisfied" },
    low: { label: "Rest Day", icon: "sentiment_very_dissatisfied" },
  };

  const currentMood = log.mood ? moodMap[log.mood] : null;

  return (
    <AppShell title="Today's Overview">
      <div className="space-y-8 md:space-y-10">
        {/* Date & Greeting Header */}
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="font-label text-on-surface-variant font-medium mb-1">{displayDate}</p>
            <h2 className="font-headline text-4xl md:text-5xl font-bold tracking-tight text-on-surface">
              {greeting}, <span className="text-primary">{settings.username}.</span>
            </h2>
          </div>
          {currentMood && (
            <div className="flex gap-2">
              <span className="inline-flex items-center px-4 py-2 rounded-full bg-secondary-container text-on-secondary-container font-label text-sm font-semibold">
                <span className="material-symbols-outlined text-[18px] mr-2">{currentMood.icon}</span>
                {currentMood.label}
              </span>
            </div>
          )}
        </section>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
          <CalorieHero remaining={remaining} consumed={consumed} burned={burned} goal={log.calorieGoal} />
          <MacrosCard protein={{ current: 45, goal: 120 }} carbs={{ current: 110, goal: 200 }} fats={{ current: 30, goal: 65 }} />
          <RecentEntries entries={log.entries} />
          <WeightProgress currentWeight={log.weight || 0} weeklyChange={weeklyChange} weeklyData={weightData} />
        </div>
      </div>
    </AppShell>
  );
}
