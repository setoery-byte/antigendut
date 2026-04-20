export interface Entry {
  id: string;
  date: string; // YYYY-MM-DD
  type: "food" | "drink" | "exercise";
  name: string;
  calories: number;
  mediaData: string; // base64 data URL
  mediaType: "image" | "video";
  mealType?: "breakfast" | "lunch" | "dinner" | "snack";
  time: string; // HH:mm
  notes?: string;
}

export interface DailyLog {
  date: string; // YYYY-MM-DD
  entries: Entry[];
  weight?: number; // kg
  mood?: "energized" | "good" | "neutral" | "tired" | "low";
  calorieGoal: number;
}

const STORAGE_KEY = "antigendut_data";
const SETTINGS_KEY = "antigendut_settings";

export interface AppSettings {
  calorieGoal: number;
  username: string;
}

function getDefaultSettings(): AppSettings {
  return {
    calorieGoal: 2000,
    username: "User",
  };
}

export function getSettings(): AppSettings {
  if (typeof window === "undefined") return getDefaultSettings();
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return getDefaultSettings();
    return JSON.parse(raw);
  } catch {
    return getDefaultSettings();
  }
}

export function saveSettings(settings: AppSettings): void {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

function getAllLogs(): Record<string, DailyLog> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

function saveAllLogs(logs: Record<string, DailyLog>): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));
}

export function getDailyLog(date: string): DailyLog {
  const logs = getAllLogs();
  const settings = getSettings();
  return (
    logs[date] || {
      date,
      entries: [],
      calorieGoal: settings.calorieGoal,
    }
  );
}

export function saveDailyLog(log: DailyLog): void {
  const logs = getAllLogs();
  logs[log.date] = log;
  saveAllLogs(logs);
}

export function addEntry(date: string, entry: Omit<Entry, "id" | "date">): Entry {
  const log = getDailyLog(date);
  const newEntry: Entry = {
    ...entry,
    id: crypto.randomUUID(),
    date,
  };
  log.entries.push(newEntry);
  saveDailyLog(log);
  return newEntry;
}

export function removeEntry(date: string, entryId: string): void {
  const log = getDailyLog(date);
  log.entries = log.entries.filter((e) => e.id !== entryId);
  saveDailyLog(log);
}

export function updateWeight(date: string, weight: number): void {
  const log = getDailyLog(date);
  log.weight = weight;
  saveDailyLog(log);
}

export function updateMood(date: string, mood: DailyLog["mood"]): void {
  const log = getDailyLog(date);
  log.mood = mood;
  saveDailyLog(log);
}

export function getEntriesByDateRange(
  startDate: string,
  endDate: string
): DailyLog[] {
  const logs = getAllLogs();
  const results: DailyLog[] = [];
  const current = new Date(startDate);
  const end = new Date(endDate);

  while (current <= end) {
    const dateStr = formatDate(current);
    if (logs[dateStr]) {
      results.push(logs[dateStr]);
    }
    current.setDate(current.getDate() + 1);
  }

  return results;
}

export function getDatesWithEntries(): Set<string> {
  const logs = getAllLogs();
  return new Set(
    Object.keys(logs).filter((date) => logs[date].entries.length > 0)
  );
}

export function getWeightHistory(days: number = 30): { date: string; weight: number }[] {
  const logs = getAllLogs();
  const today = new Date();
  const results: { date: string; weight: number }[] = [];

  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dateStr = formatDate(d);
    if (logs[dateStr]?.weight) {
      results.push({ date: dateStr, weight: logs[dateStr].weight! });
    }
  }

  return results;
}

// Helpers
export function formatDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function parseDate(dateStr: string): Date {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function getCaloriesConsumed(log: DailyLog): number {
  return log.entries
    .filter((e) => e.type === "food" || e.type === "drink")
    .reduce((sum, e) => sum + e.calories, 0);
}

export function getCaloriesBurned(log: DailyLog): number {
  return log.entries
    .filter((e) => e.type === "exercise")
    .reduce((sum, e) => sum + e.calories, 0);
}

export function getCaloriesRemaining(log: DailyLog): number {
  return log.calorieGoal - getCaloriesConsumed(log) + getCaloriesBurned(log);
}

export function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good Morning";
  if (hour < 17) return "Good Afternoon";
  return "Good Evening";
}

export function formatDisplayDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
  });
}

export function getMealIcon(type: Entry["type"], mealType?: Entry["mealType"]): string {
  if (type === "exercise") return "fitness_center";
  if (type === "drink") return "local_cafe";
  switch (mealType) {
    case "breakfast":
      return "bakery_dining";
    case "lunch":
      return "set_meal";
    case "dinner":
      return "dinner_dining";
    case "snack":
      return "icecream";
    default:
      return "restaurant";
  }
}

export function getMealLabel(type: Entry["type"], mealType?: Entry["mealType"]): string {
  if (type === "exercise") return "Exercise";
  if (type === "drink") return "Drink";
  switch (mealType) {
    case "breakfast":
      return "Breakfast";
    case "lunch":
      return "Lunch";
    case "dinner":
      return "Dinner";
    case "snack":
      return "Snack";
    default:
      return "Meal";
  }
}

// Seed demo data for first visit
export function seedDemoData(): void {
  if (typeof window === "undefined") return;
  const logs = getAllLogs();
  if (Object.keys(logs).length > 0) return; // Already has data

  const today = new Date();
  const todayStr = formatDate(today);

  const settings: AppSettings = { calorieGoal: 2000, username: "Alex" };
  saveSettings(settings);

  // Today's entries
  const todayLog: DailyLog = {
    date: todayStr,
    entries: [
      {
        id: crypto.randomUUID(),
        date: todayStr,
        type: "food",
        name: "Avocado Toast",
        calories: 320,
        mediaData: "",
        mediaType: "image",
        mealType: "breakfast",
        time: "08:30",
      },
      {
        id: crypto.randomUUID(),
        date: todayStr,
        type: "drink",
        name: "Oat Milk Latte",
        calories: 150,
        mediaData: "",
        mediaType: "image",
        time: "10:15",
      },
      {
        id: crypto.randomUUID(),
        date: todayStr,
        type: "food",
        name: "Grilled Chicken Salad",
        calories: 380,
        mediaData: "",
        mediaType: "image",
        mealType: "lunch",
        time: "13:00",
      },
      {
        id: crypto.randomUUID(),
        date: todayStr,
        type: "exercise",
        name: "Morning Run",
        calories: 320,
        mediaData: "",
        mediaType: "image",
        time: "06:30",
        notes: "5km run in 28 minutes",
      },
    ],
    weight: 76.4,
    mood: "energized",
    calorieGoal: 2000,
  };

  // Past week data
  const pastLogs: Record<string, DailyLog> = {};
  const weights = [77.2, 77.0, 76.8, 76.9, 76.6, 76.5, 76.4];
  const moods: DailyLog["mood"][] = ["good", "energized", "neutral", "good", "tired", "energized", "energized"];

  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dateStr = formatDate(d);
    if (i === 0) {
      pastLogs[dateStr] = todayLog;
    } else {
      pastLogs[dateStr] = {
        date: dateStr,
        entries: [
          {
            id: crypto.randomUUID(),
            date: dateStr,
            type: "food",
            name: "Oatmeal Bowl",
            calories: 280 + Math.floor(Math.random() * 100),
            mediaData: "",
            mediaType: "image",
            mealType: "breakfast",
            time: "08:00",
          },
          {
            id: crypto.randomUUID(),
            date: dateStr,
            type: "food",
            name: "Salmon & Rice",
            calories: 450 + Math.floor(Math.random() * 100),
            mediaData: "",
            mediaType: "image",
            mealType: "lunch",
            time: "12:30",
          },
          {
            id: crypto.randomUUID(),
            date: dateStr,
            type: "exercise",
            name: "Gym Workout",
            calories: 250 + Math.floor(Math.random() * 150),
            mediaData: "",
            mediaType: "image",
            time: "17:00",
          },
        ],
        weight: weights[6 - i],
        mood: moods[6 - i],
        calorieGoal: 2000,
      };
    }
  }

  saveAllLogs(pastLogs);
}
