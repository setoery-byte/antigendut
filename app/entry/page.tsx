"use client";

import { useEffect, useState, useRef } from "react";
import AppShell from "@/components/AppShell";
import {
  addEntry,
  getDailyLog,
  removeEntry,
  updateWeight,
  updateMood,
  formatDate,
  formatDisplayDate,
  getCaloriesConsumed,
  getCaloriesBurned,
  getCaloriesRemaining,
  getMealIcon,
  getMealLabel,
  seedDemoData,
  type DailyLog,
  type Entry,
} from "@/lib/storage";

type EntryType = "food" | "drink" | "exercise";
type MealType = "breakfast" | "lunch" | "dinner" | "snack";

export default function EntryPage() {
  const [log, setLog] = useState<DailyLog | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [entryType, setEntryType] = useState<EntryType>("food");
  const [name, setName] = useState("");
  const [calories, setCalories] = useState("");
  const [mealType, setMealType] = useState<MealType>("breakfast");
  const [time, setTime] = useState(
    new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })
  );
  const [notes, setNotes] = useState("");
  const [mediaData, setMediaData] = useState("");
  const [mediaType, setMediaType] = useState<"image" | "video">("image");
  const [weight, setWeight] = useState("");
  const [mood, setMood] = useState<DailyLog["mood"]>("good");

  const formRef = useRef<HTMLDivElement>(null);
  const entriesRef = useRef<HTMLDivElement>(null);
  const today = formatDate(new Date());

  const reload = () => {
    const todayLog = getDailyLog(today);
    setLog(todayLog);
    if (todayLog.weight) setWeight(todayLog.weight.toString());
    if (todayLog.mood) setMood(todayLog.mood);
  };

  useEffect(() => {
    seedDemoData();
    reload();
  }, []);

  useEffect(() => {
    if (showForm && formRef.current) {
      formRef.current.scrollIntoView({ behavior: "smooth", block: "start" }); 
    }
  }, [showForm]);

  const handleMediaUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const isVideo = file.type.startsWith("video/");
    setMediaType(isVideo ? "video" : "image");

    const reader = new FileReader();
    reader.onload = (ev) => {
      setMediaData(ev.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !calories) return;

    addEntry(today, {
      type: entryType,
      name,
      calories: parseInt(calories),
      mediaData,
      mediaType,
      mealType: entryType === "food" ? mealType : undefined,
      time,
      notes,
    });

    // Reset form
    setName("");
    setCalories("");
    setNotes("");
    setMediaData("");
    setShowForm(false);
    reload();
  };

  const handleDelete = (entryId: string) => {
    removeEntry(today, entryId);
    reload();
  };

  const handleWeightSave = () => {
    if (weight) {
      updateWeight(today, parseFloat(weight));
      reload();
    }
  };

  const handleMoodSave = (m: DailyLog["mood"]) => {
    setMood(m);
    updateMood(today, m);
    reload();
  };

  if (!log) {
    return (
      <AppShell title="Daily Entry">
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent animate-spin" />
        </div>
      </AppShell>
    );
  }

  const consumed = getCaloriesConsumed(log);
  const burned = getCaloriesBurned(log);
  const remaining = getCaloriesRemaining(log);

  const moods: { key: DailyLog["mood"]; icon: string; label: string }[] = [
    { key: "energized", icon: "sentiment_very_satisfied", label: "Energized" },
    { key: "good", icon: "sentiment_satisfied", label: "Good" },
    { key: "neutral", icon: "sentiment_neutral", label: "Neutral" },
    { key: "tired", icon: "sentiment_dissatisfied", label: "Tired" },
    { key: "low", icon: "sentiment_very_dissatisfied", label: "Low" },
  ];

  return (
    <AppShell title="Daily Entry">
      <div ref={entriesRef} className="space-y-8">
        {/* Date Header */}
        <section className="entry-section">
          <p className="font-label text-on-surface-variant font-medium mb-1">
            {formatDisplayDate(new Date())}
          </p>
          <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight text-on-surface">
            Today&apos;s Log
          </h2>
        </section>

        {/* Quick Stats */}
        <section className="entry-section grid grid-cols-3 gap-3 md:gap-6">
          <div className="bg-surface-container-low rounded-2xl p-4 md:p-6 text-center">
            <p className="font-label text-xs md:text-sm text-on-surface-variant mb-1">Consumed</p>
            <p className="font-headline text-xl md:text-2xl font-bold text-on-surface">{consumed}</p>
            <p className="font-label text-xs text-on-surface-variant">kcal</p>
          </div>
          <div className="bg-surface-container-low rounded-2xl p-4 md:p-6 text-center">
            <p className="font-label text-xs md:text-sm text-on-surface-variant mb-1">Burned</p>
            <p className="font-headline text-xl md:text-2xl font-bold text-tertiary">{burned}</p>
            <p className="font-label text-xs text-on-surface-variant">kcal</p>
          </div>
          <div className="bg-surface-container-low rounded-2xl p-4 md:p-6 text-center">
            <p className="font-label text-xs md:text-sm text-on-surface-variant mb-1">Remaining</p>
            <p className="font-headline text-xl md:text-2xl font-bold text-primary">{remaining}</p>
            <p className="font-label text-xs text-on-surface-variant">kcal</p>
          </div>
        </section>

        {/* Weight & Mood Row */}
        <section className="entry-section grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Weight Input */}
          <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-[0_4px_16px_-8px_rgba(39,23,28,0.04)]">
            <h3 className="font-headline text-lg font-semibold text-on-surface mb-4">
              <span className="material-symbols-outlined text-primary align-middle mr-2">monitor_weight</span>
              Today&apos;s Weight
            </h3>
            <div className="flex items-center gap-3">
              <input
                type="number"
                step="0.1"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="0.0"
                className="flex-1 bg-surface-variant rounded-xl px-4 py-3 font-headline text-xl font-semibold text-on-surface outline-none focus:ring-2 focus:ring-primary/30 transition-all"
              />
              <span className="font-body text-on-surface-variant">kg</span>
              <button
                onClick={handleWeightSave}
                className="px-4 py-3 bg-primary rounded-xl text-on-primary font-label font-semibold text-sm hover:opacity-90 transition-opacity"
              >
                Save
              </button>
            </div>
          </div>

          {/* Mood Selector */}
          <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-[0_4px_16px_-8px_rgba(39,23,28,0.04)]">
            <h3 className="font-headline text-lg font-semibold text-on-surface mb-4">
              <span className="material-symbols-outlined text-primary align-middle mr-2">mood</span>
              How are you feeling?
            </h3>
            <div className="flex gap-2 flex-wrap">
              {moods.map((m) => (
                <button
                  key={m.key}
                  onClick={() => handleMoodSave(m.key)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-full font-label text-sm font-semibold transition-all ${
                    mood === m.key
                      ? "bg-secondary-container text-on-secondary-container scale-105"
                      : "bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest"
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">{m.icon}</span>
                  {m.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Add Entry Button */}
        {!showForm && (
          <section className="entry-section">
            <button
              onClick={() => setShowForm(true)}
              className="w-full py-5 rounded-2xl border-2 border-dashed border-outline-variant/30 hover:border-primary/40 hover:bg-primary/5 transition-all flex items-center justify-center gap-3 text-on-surface-variant hover:text-primary"
            >
              <span className="material-symbols-outlined text-2xl">add_circle</span>
              <span className="font-headline font-semibold text-lg">Add New Entry</span>
            </button>
          </section>
        )}

        {/* Entry Form */}
        {showForm && (
          <section ref={formRef} className="bg-surface-container-lowest rounded-3xl p-6 md:p-8 shadow-[0_8px_32px_-12px_rgba(39,23,28,0.08)]">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-headline text-xl font-semibold text-on-surface">New Entry</h3>
              <button
                onClick={() => setShowForm(false)}
                className="p-2 rounded-full hover:bg-surface-container-high transition-colors"
              >
                <span className="material-symbols-outlined text-on-surface-variant">close</span>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Entry Type Selector */}
              <div className="form-field flex gap-2">
                {(["food", "drink", "exercise"] as EntryType[]).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setEntryType(type)}
                    className={`flex-1 py-3 rounded-xl font-label font-semibold text-sm capitalize transition-all ${
                      entryType === type
                        ? "bg-gradient-to-br from-primary to-primary-container text-on-primary shadow-[0_8px_16px_-6px_rgba(185,0,100,0.3)]"
                        : "bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest"
                    }`}
                  >
                    <span className="material-symbols-outlined text-[18px] align-middle mr-1">
                      {type === "food" ? "restaurant" : type === "drink" ? "local_cafe" : "fitness_center"}
                    </span>
                    {type}
                  </button>
                ))}
              </div>

              {/* Meal Type (only for food) */}
              {entryType === "food" && (
                <div className="form-field">
                  <label className="font-label text-sm text-on-surface-variant font-medium mb-2 block">
                    Meal Type
                  </label>
                  <div className="flex gap-2">
                    {(["breakfast", "lunch", "dinner", "snack"] as MealType[]).map((mt) => (
                      <button
                        key={mt}
                        type="button"
                        onClick={() => setMealType(mt)}
                        className={`flex-1 py-2.5 rounded-xl font-label text-xs font-semibold capitalize transition-all ${
                          mealType === mt
                            ? "bg-secondary-container text-on-secondary-container"
                            : "bg-surface-variant text-on-surface-variant"
                        }`}
                      >
                        {mt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Name Input */}
              <div className="form-field">
                <label className="font-label text-sm text-on-surface-variant font-medium mb-2 block">
                  {entryType === "exercise" ? "Activity Name" : "Food / Drink Name"}
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={entryType === "exercise" ? "e.g. Morning Run" : "e.g. Grilled Chicken"}
                  className="w-full bg-surface-variant rounded-xl px-4 py-3 font-body text-on-surface outline-none focus:ring-2 focus:ring-primary/30 transition-all placeholder:text-on-surface-variant/40"
                  required
                />
              </div>

              {/* Calories & Time Row */}
              <div className="form-field grid grid-cols-2 gap-4">
                <div>
                  <label className="font-label text-sm text-on-surface-variant font-medium mb-2 block">
                    {entryType === "exercise" ? "Calories Burned" : "Calories"}
                  </label>
                  <input
                    type="number"
                    value={calories}
                    onChange={(e) => setCalories(e.target.value)}
                    placeholder="0"
                    className="w-full bg-surface-variant rounded-xl px-4 py-3 font-body text-on-surface outline-none focus:ring-2 focus:ring-primary/30 transition-all placeholder:text-on-surface-variant/40"
                    required
                  />
                </div>
                <div>
                  <label className="font-label text-sm text-on-surface-variant font-medium mb-2 block">
                    Time
                  </label>
                  <input
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full bg-surface-variant rounded-xl px-4 py-3 font-body text-on-surface outline-none focus:ring-2 focus:ring-primary/30 transition-all"
                  />
                </div>
              </div>

              {/* Media Upload */}
              <div className="form-field">
                <label className="font-label text-sm text-on-surface-variant font-medium mb-2 block">
                  Photo / Video
                </label>
                <div className="relative">
                  {mediaData ? (
                    <div className="relative rounded-2xl overflow-hidden bg-surface-container-high">
                      {mediaType === "image" ? (
                        <img
                          src={mediaData}
                          alt="Preview"
                          className="w-full h-48 object-cover"
                        />
                      ) : (
                        <video
                          src={mediaData}
                          className="w-full h-48 object-cover"
                          controls
                        />
                      )}
                      <button
                        type="button"
                        onClick={() => setMediaData("")}
                        className="absolute top-2 right-2 p-1.5 bg-on-surface/60 rounded-full text-white hover:bg-on-surface/80 transition-colors"
                      >
                        <span className="material-symbols-outlined text-[18px]">close</span>
                      </button>
                    </div>
                  ) : (
                    <label className="flex flex-col items-center justify-center h-36 rounded-2xl border-2 border-dashed border-outline-variant/30 hover:border-primary/40 hover:bg-primary/5 cursor-pointer transition-all">
                      <span className="material-symbols-outlined text-3xl text-on-surface-variant/40 mb-2">
                        add_a_photo
                      </span>
                      <span className="font-label text-sm text-on-surface-variant/50">
                        Tap to upload photo or video
                      </span>
                      <input
                        type="file"
                        accept="image/*,video/*"
                        capture="environment"
                        onChange={handleMediaUpload}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>
              </div>

              {/* Notes */}
              <div className="form-field">
                <label className="font-label text-sm text-on-surface-variant font-medium mb-2 block">
                  Notes (optional)
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Add any notes..."
                  rows={2}
                  className="w-full bg-surface-variant rounded-xl px-4 py-3 font-body text-on-surface outline-none focus:ring-2 focus:ring-primary/30 transition-all resize-none placeholder:text-on-surface-variant/40"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full py-4 rounded-full bg-gradient-to-br from-primary to-primary-container text-on-primary font-label font-bold shadow-[0_16px_32px_-12px_rgba(185,0,100,0.3)] hover:opacity-90 transition-opacity text-base"
              >
                Save Entry
              </button>
            </form>
          </section>
        )}

        {/* Today's Entries List */}
        <section className="entry-section">
          <h3 className="font-headline text-xl font-semibold text-on-surface mb-4">
            Today&apos;s Entries ({log.entries.length})
          </h3>
          <div className="space-y-3">
            {log.entries.length === 0 ? (
              <div className="text-center py-12 text-on-surface-variant/40">
                <span className="material-symbols-outlined text-5xl mb-3 block">no_meals</span>
                <p className="font-headline font-medium text-lg">No entries yet</p>
                <p className="font-body text-sm mt-1">Tap the button above to log your first meal!</p>
              </div>
            ) : (
              log.entries.map((entry) => (
                <div
                  key={entry.id}
                  className="bg-surface-container-lowest rounded-2xl p-4 flex items-center gap-4 shadow-[0_2px_8px_-4px_rgba(39,23,28,0.04)] hover:shadow-[0_4px_16px_-6px_rgba(39,23,28,0.08)] transition-shadow"
                >
                  <div className="w-14 h-14 rounded-2xl bg-surface-container-high flex items-center justify-center text-primary flex-shrink-0 overflow-hidden">
                    {entry.mediaData ? (
                      entry.mediaType === "image" ? (
                        <img
                          src={entry.mediaData}
                          alt={entry.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="material-symbols-outlined">videocam</span>
                      )
                    ) : (
                      <span className="material-symbols-outlined text-2xl">
                        {getMealIcon(entry.type, entry.mealType)}
                      </span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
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
                    <p className={`font-headline font-semibold ${entry.type === "exercise" ? "text-tertiary" : "text-on-surface"}`}>
                      {entry.type === "exercise" ? "-" : "+"}{entry.calories}
                    </p>
                    <p className="font-label text-xs text-on-surface-variant">kcal</p>
                  </div>
                  <button
                    onClick={() => handleDelete(entry.id)}
                    className="p-2 rounded-full hover:bg-error-container/30 text-on-surface-variant/40 hover:text-error transition-all flex-shrink-0"
                  >
                    <span className="material-symbols-outlined text-[20px]">delete</span>
                  </button>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
