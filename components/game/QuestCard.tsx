"use client";

import type { Category, TaskStatus } from "@/lib/mockData";
import { useAppSettings } from "@/components/LanguageProvider";

type QuestCardProps = { title: string; category: Category; xp: number; status: TaskStatus; onComplete?: () => void };

export function QuestCard({ title, category, xp, status, onComplete }: QuestCardProps) {
  const { t } = useAppSettings();
  const isCompleted = status === "completed";
  return (
    <article className={isCompleted ? "min-w-0 rounded-xl border-2 border-[var(--accent-green-deep)]/40 bg-[var(--accent-green)]/25 p-4 shadow-pixel-sm transition" : "min-w-0 rounded-xl border-2 border-[var(--border-soft)] bg-[var(--bg-panel)] p-4 shadow-pixel-sm transition hover:-translate-y-0.5"}>
      <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2"><span className="rounded-sm border-2 border-[var(--border-soft)] bg-[var(--accent-green)]/25 px-2 py-1 text-xs font-black leading-4 text-[var(--text-main)]">{t.categories[category]}</span><span className={isCompleted ? "text-sm font-black leading-5 text-[var(--accent-green-deep)]" : "text-sm font-black leading-5 text-[var(--text-muted)]"}>{t.status[status]}</span></div>
          <h3 className={isCompleted ? "mt-3 break-words text-base font-black leading-6 text-[var(--text-muted)] line-through sm:text-lg" : "mt-3 break-words text-base font-black leading-6 text-[var(--text-main)] sm:text-lg"}>{title}</h3>
        </div>
        <div className="flex shrink-0 items-center gap-3 sm:flex-col sm:items-end"><span className="whitespace-nowrap rounded-sm border-2 border-[var(--border-soft)] bg-[var(--accent-orange)]/25 px-3 py-1 text-sm font-black text-[var(--text-main)]">+{xp} XP</span><button type="button" onClick={onComplete} disabled={isCompleted} className={isCompleted ? "cursor-not-allowed rounded-sm border-2 border-[var(--border-soft)] bg-[var(--bg-panel-strong)] px-4 py-2 text-sm font-black text-[var(--accent-green-deep)]" : "rounded-sm border-2 border-[var(--border-soft)] bg-[var(--accent-green-deep)] px-4 py-2 text-sm font-black text-white shadow-pixel-sm transition hover:-translate-y-0.5 hover:bg-[var(--accent-green)]"}>{isCompleted ? t.common.completed : t.common.complete}</button></div>
      </div>
    </article>
  );
}
