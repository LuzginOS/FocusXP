"use client";

import type { GoalMilestone } from "@/lib/mockData";

type GoalMarkerCardProps = {
  milestone: GoalMilestone;
  index: number;
};

const markerStyles = {
  completed: "border-emerald-700/35 bg-emerald-100 text-emerald-900",
  current: "border-amber-700/45 bg-yellow-100 text-amber-950",
  locked: "border-stone-500/25 bg-stone-100 text-stone-500",
};

export function GoalMarkerCard({ milestone, index }: GoalMarkerCardProps) {
  return (
    <div className={`min-w-0 rounded-xl border-2 p-4 shadow-pixel-sm ${markerStyles[milestone.status]}`}>
      <p className="break-words text-xs font-black uppercase leading-5 tracking-[0.14em] opacity-70">#{index + 1} · {milestone.status}</p>
      <h3 className="mt-2 break-words text-base font-black leading-6">{milestone.title}</h3>
    </div>
  );
}
