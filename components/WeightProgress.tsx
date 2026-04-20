"use client";

interface WeightProgressProps {
  currentWeight: number;
  weeklyChange: number;
  weeklyData: number[];
}

export default function WeightProgress({
  currentWeight,
  weeklyChange,
  weeklyData,
}: WeightProgressProps) {
  const maxVal = Math.max(...weeklyData, 1);
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  return (
    <article className="md:col-span-5 bg-surface-container-low rounded-3xl p-8 flex flex-col">
      <h3 className="font-headline text-lg font-medium text-on-surface-variant mb-2">Weight Progress</h3>
      <div className="flex items-baseline gap-2 mb-6 flex-wrap">
        <span className="font-headline text-4xl font-bold tracking-tight text-on-surface">
          {currentWeight > 0 ? currentWeight.toFixed(1) : "—"}
        </span>
        <span className="font-body text-on-surface-variant">kg</span>
        {weeklyChange !== 0 && (
          <span
            className={`ml-auto inline-flex items-center font-label text-sm font-semibold px-2 py-1 rounded-md ${
              weeklyChange < 0
                ? "text-tertiary bg-tertiary-fixed/20"
                : "text-error bg-error-container/40"
            }`}
          >
            <span className="material-symbols-outlined text-[16px] mr-1">
              {weeklyChange < 0 ? "trending_down" : "trending_up"}
            </span>
            {Math.abs(weeklyChange).toFixed(1)} kg this week
          </span>
        )}
      </div>

      {/* Bar Chart */}
      <div className="flex-1 w-full bg-surface-container-highest/40 rounded-2xl flex items-end justify-between p-4 min-h-[150px] gap-2">
        {weeklyData.map((val, i) => {
          const height = maxVal > 0 ? (val / maxVal) * 100 : 0;
          const isLast = i === weeklyData.length - 1;
          return (
            <div
              key={i}
              className={`w-full rounded-t-md transition-all ${isLast ? "bg-primary-container" : "bg-primary/20"}`}
              style={{
                height: `${Math.max(height, 5)}%`,
                opacity: 0.3 + (i / weeklyData.length) * 0.7,
              }}
            />
          );
        })}
      </div>
      <div className="flex justify-between mt-2 font-label text-xs text-on-surface-variant px-2">
        {weeklyData.map((_, i) => (
          <span key={i}>{days[i]}</span>
        ))}
      </div>
    </article>
  );
}
