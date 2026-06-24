"use client";

import type { Category, TaskStatus } from "@/lib/mockData";
import { XPBadge } from "./XPBadge";

type TaskCardProps = {
  title: string;
  category: Category;
  xp: number;
  status: TaskStatus;
  onComplete?: () => void;
};

export function TaskCard({ title, category, xp, status, onComplete }: TaskCardProps) {
  const isCompleted = status === "completed";

  return (
    <article className={isCompleted ? "rounded-lg border border-emerald-200 bg-emerald-50/70 p-5 shadow-soft" : "rounded-lg border border-slate-200 bg-white p-5 shadow-soft"}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-focus-50 px-3 py-1 text-xs font-semibold text-focus-600">{category}</span>
            <span className={isCompleted ? "text-sm font-medium text-emerald-700" : "text-sm font-medium text-slate-500"}>{isCompleted ? "completed" : "pending"}</span>
          </div>
          <h2 className={isCompleted ? "mt-3 break-words text-lg font-semibold text-slate-500 line-through" : "mt-3 break-words text-lg font-semibold text-focus-900"}>{title}</h2>
        </div>
        <div className="flex shrink-0 items-center gap-3 sm:flex-col sm:items-end">
          <XPBadge xp={xp} />
          <button type="button" onClick={onComplete} disabled={isCompleted} className={isCompleted ? "cursor-not-allowed rounded-md border border-emerald-200 bg-white/70 px-4 py-2 text-sm font-semibold text-emerald-700" : "rounded-md bg-focus-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-focus-500"}>{isCompleted ? "Completed" : "Complete"}</button>
        </div>
      </div>
    </article>
  );
}
