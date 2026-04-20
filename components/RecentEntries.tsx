"use client";

import Link from "next/link";
import type { Entry } from "@/lib/storage";
import { getMealIcon, getMealLabel } from "@/lib/storage";

interface RecentEntriesProps {
  entries: Entry[];
}

export default function RecentEntries({ entries }: RecentEntriesProps) {
  const displayEntries = entries.slice(0, 5);

  return (
    <article className="md:col-span-7 bg-surface-container-lowest rounded-3xl p-8 shadow-[0_8px_24px_-12px_rgba(39,23,28,0.04)]">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-headline text-xl font-semibold text-on-surface">Recent Entries</h3>
        <Link
          href="/history"
          className="text-primary font-label text-sm font-semibold hover:text-primary-container transition-colors"
        >
          View All
        </Link>
      </div>
      <div className="space-y-5">
        {displayEntries.length === 0 ? (
          <div className="text-center py-8 opacity-50">
            <span className="material-symbols-outlined text-4xl mb-2 block">no_meals</span>
            <p className="font-label text-sm">No entries yet today</p>
          </div>
        ) : (
          displayEntries.map((entry) => (
            <div key={entry.id} className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-surface-container-high flex items-center justify-center text-primary flex-shrink-0">
                {entry.mediaData ? (
                  entry.mediaType === "image" ? (
                    <img src={entry.mediaData} alt={entry.name} className="w-full h-full object-cover rounded-2xl" />
                  ) : (
                    <span className="material-symbols-outlined">videocam</span>
                  )
                ) : (
                  <span className="material-symbols-outlined">{getMealIcon(entry.type, entry.mealType)}</span>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-headline font-semibold text-on-surface truncate">{entry.name}</h4>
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
                <p className="font-headline font-semibold text-on-surface">{entry.calories}</p>
                <p className="font-label text-xs text-on-surface-variant">kcal</p>
              </div>
            </div>
          ))
        )}
      </div>
    </article>
  );
}
