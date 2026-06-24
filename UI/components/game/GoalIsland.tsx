"use client";

import { journeyMilestones } from "@/lib/mockData";
import { useAppSettings } from "@/components/LanguageProvider";
import { ProgressBar } from "@/components/ui/ProgressBar";

const markerStyles = {
  completed: "border-[var(--accent-green-deep)]/40 bg-[var(--accent-green)]/25 text-[var(--text-main)]",
  current: "border-[var(--border-main)] bg-[var(--accent-orange)]/25 text-[var(--text-main)] scale-[1.03]",
  locked: "border-[var(--border-soft)] bg-[var(--bg-elevated)] text-[var(--text-muted)]",
};

export function GoalIsland() {
  const { t } = useAppSettings();

  return (
    <div className="rounded-3xl border-2 border-[var(--border-soft)] bg-[var(--accent-blue)]/20 p-4 shadow-pixel-sm">
      <div className="grid gap-5 xl:grid-cols-[280px_minmax(0,1fr)]">
        <div className="min-w-0">
          <p className="text-xs font-black uppercase tracking-[0.16em] text-[var(--text-soft)]">{t.goal.route}</p>
          <h3 className="mt-2 break-words text-2xl font-black leading-tight text-[var(--text-main)]">{t.goal.title}</h3>
          <div className="mt-4">
            <ProgressBar value={43} label={t.goal.progress} tone="blue" />
          </div>
        </div>

        <div className="relative grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          <div className="pointer-events-none absolute left-6 right-6 top-1/2 hidden h-1 -translate-y-1/2 rounded-full bg-[var(--accent-blue)]/35 xl:block" />
          {journeyMilestones.map((milestone, index) => (
            <div key={milestone.id} className={`relative z-10 min-w-0 rounded-2xl border-2 p-3 shadow-pixel-sm ${markerStyles[milestone.status]}`}>
              <div className="mb-2 grid size-7 place-items-center rounded-full border-2 border-current bg-[var(--bg-panel-strong)]/75 text-xs font-black">{index + 1}</div>
              <p className="break-words text-xs font-black uppercase leading-4 tracking-[0.12em] opacity-70">{t.status[milestone.status]}</p>
              <h4 className="mt-1 break-words text-sm font-black leading-5">{t.goal.milestones[index]}</h4>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
