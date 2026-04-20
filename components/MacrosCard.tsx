"use client";

interface MacroData {
  label: string;
  current: number;
  goal: number;
  color: string;
}

interface MacrosCardProps {
  protein: { current: number; goal: number };
  carbs: { current: number; goal: number };
  fats: { current: number; goal: number };
}

export default function MacrosCard({ protein, carbs, fats }: MacrosCardProps) {
  const macros: MacroData[] = [
    { label: "Protein", ...protein, color: "bg-primary" },
    { label: "Carbs", ...carbs, color: "bg-secondary" },
    { label: "Fats", ...fats, color: "bg-tertiary-fixed-dim" },
  ];

  return (
    <article className="md:col-span-4 bg-surface-container-low rounded-3xl p-8 flex flex-col justify-between">
      <h3 className="font-headline text-lg font-medium text-on-surface-variant mb-6">Macros</h3>
      <div className="space-y-6">
        {macros.map((macro) => {
          const percent = Math.min((macro.current / macro.goal) * 100, 100);
          return (
            <div key={macro.label}>
              <div className="flex justify-between font-label text-sm mb-2">
                <span className="text-on-surface font-semibold">{macro.label}</span>
                <span className="text-on-surface-variant">
                  {macro.current}g / {macro.goal}g
                </span>
              </div>
              <div className="h-3 w-full bg-surface-container-highest rounded-full overflow-hidden">
                <div
                  className={`h-full ${macro.color} rounded-full transition-all duration-700`}
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </article>
  );
}
