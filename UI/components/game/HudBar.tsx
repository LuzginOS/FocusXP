"use client";

import { stats, tasks } from "@/lib/mockData";
import { countCompletedTasks } from "@/lib/stats";
import { calculateLevel } from "@/lib/xp";

export function HudBar() {
  const level = calculateLevel(stats.totalXp);
  const completed = countCompletedTasks(tasks);

  return (
    <div className="grid gap-3 rounded-xl border-2 border-amber-950/30 bg-amber-100/90 p-3 shadow-pixel md:grid-cols-4">
      <HudTile label="Level" value={`Lv. ${level}`} />
      <HudTile label="Today XP" value={`${stats.todayXp} XP`} />
      <HudTile label="Streak" value={`${stats.currentStreak} days`} />
      <HudTile label="Completed" value={`${completed} / ${tasks.length}`} />
    </div>
  );
}

function HudTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-amber-50 px-4 py-3">
      <p className="truncate text-xs font-black uppercase tracking-[0.16em] text-amber-800/70">{label}</p>
      <p className="break-words text-xl font-black text-amber-950">{value}</p>
    </div>
  );
}
