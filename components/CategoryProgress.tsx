"use client";

import type { Category } from "@/lib/mockData";

type CategoryProgressProps = {
  category: Category;
  xp: number;
  maxXp: number;
};

export function CategoryProgress({ category, xp, maxXp }: CategoryProgressProps) {
  const progress = Math.min(Math.round((xp / maxXp) * 100), 100);

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4">
      <div className="flex items-center justify-between gap-3">
        <p className="break-words font-semibold text-focus-900">{category}</p>
        <p className="shrink-0 whitespace-nowrap text-sm text-slate-500">{xp} / {maxXp} XP</p>
      </div>
      <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-100">
        <div className="h-full rounded-full bg-focus-500" style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}
