"use client";

interface CalorieHeroProps {
  remaining: number;
  consumed: number;
  burned: number;
  goal: number;
}

export default function CalorieHero({
  remaining,
  consumed,
  burned,
  goal,
}: CalorieHeroProps) {
  const progressPercent = Math.min((consumed / goal) * 100, 100);

  return (
    <article className="md:col-span-8 bg-surface-container-low rounded-3xl p-8 relative overflow-hidden flex flex-col justify-between min-h-[320px]">
      {/* Decorative Gradient Blob */}
      <div className="absolute -top-24 -right-24 w-80 h-80 bg-gradient-to-br from-primary-container/20 to-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-secondary-container/10 rounded-full blur-3xl pointer-events-none" />

      <div className="flex justify-between items-start z-10">
        <div>
          <h3 className="font-headline text-lg font-medium text-on-surface-variant mb-1">
            Calories Remaining
          </h3>
          <div className="flex items-baseline gap-2">
            <span className="font-headline text-6xl md:text-7xl font-bold tracking-tight text-on-surface">
              {remaining.toLocaleString()}
            </span>
            <span className="font-body text-on-surface-variant">kcal</span>
          </div>
        </div>
        <div className="p-3 bg-surface-container-highest rounded-2xl">
          <span className="material-symbols-outlined text-primary text-3xl">
            local_fire_department
          </span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mt-4 z-10">
        <div className="h-2 w-full bg-surface-container-highest rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary to-primary-container rounded-full transition-all duration-1000 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-6 z-10">
        <div className="bg-surface-container-highest/50 backdrop-blur-md rounded-2xl p-5 border border-outline-variant/15">
          <p className="font-label text-sm text-on-surface-variant mb-2">Consumed</p>
          <p className="font-headline text-2xl font-semibold text-on-surface">
            {consumed.toLocaleString()}{" "}
            <span className="text-sm font-body font-normal text-on-surface-variant">kcal</span>
          </p>
        </div>
        <div className="bg-surface-container-highest/50 backdrop-blur-md rounded-2xl p-5 border border-outline-variant/15">
          <p className="font-label text-sm text-on-surface-variant mb-2">Burned</p>
          <p className="font-headline text-2xl font-semibold text-tertiary">
            {burned.toLocaleString()}{" "}
            <span className="text-sm font-body font-normal text-on-surface-variant">kcal</span>
          </p>
        </div>
      </div>
    </article>
  );
}
