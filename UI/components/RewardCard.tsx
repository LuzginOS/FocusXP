"use client";

import type { RewardStatus } from "@/lib/mockData";

type RewardCardProps = {
  title: string;
  description: string;
  costXp: number;
  status: RewardStatus;
};

const statusStyles: Record<RewardStatus, string> = {
  locked: "bg-slate-100 text-slate-500",
  available: "bg-emerald-50 text-emerald-700",
  claimed: "bg-xp-100 text-xp-700",
};

export function RewardCard({ title, description, costXp, status }: RewardCardProps) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-5 shadow-soft">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h2 className="break-words text-lg font-semibold text-focus-900">{title}</h2>
          <p className="mt-2 break-words text-sm leading-6 text-slate-600">{description}</p>
        </div>
        <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[status]}`}>{status}</span>
      </div>
      <p className="mt-5 text-sm font-semibold text-focus-600">Cost: {costXp} XP</p>
    </article>
  );
}
