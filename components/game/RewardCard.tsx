"use client";

import type { RewardStatus } from "@/lib/mockData";
import { useAppSettings } from "@/components/LanguageProvider";

type RewardCardProps = { title: string; description: string; costXp: number; status: RewardStatus; tag: string };

const styles: Record<RewardStatus, string> = {
  locked: "bg-[var(--bg-elevated)] text-[var(--text-muted)] border-[var(--border-soft)]",
  available: "bg-[var(--accent-green)]/25 text-[var(--text-main)] border-[var(--accent-green-deep)]/40",
  claimed: "bg-[var(--accent-orange)]/25 text-[var(--text-main)] border-[var(--border-main)]",
};

export function RewardCard({ title, description, costXp, status, tag }: RewardCardProps) {
  const { t } = useAppSettings();
  return (
    <article className="min-w-0 rounded-xl border-2 border-[var(--border-soft)] bg-[var(--bg-panel)] p-4 shadow-pixel-sm transition hover:-translate-y-0.5">
      <div className="flex min-w-0 items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="inline-flex max-w-full break-words rounded-sm border-2 border-[var(--border-soft)] bg-[var(--accent-clay)]/20 px-2 py-1 text-xs font-black leading-4 text-[var(--text-main)]">{tag}</p>
          <h3 className="mt-3 break-words text-lg font-black leading-6 text-[var(--text-main)]">{title}</h3>
          <p className="mt-2 break-words text-sm font-semibold leading-6 text-[var(--text-muted)]">{description}</p>
        </div>
        <span className={`shrink-0 rounded-sm border-2 px-2 py-1 text-xs font-black ${styles[status]}`}>{t.status[status]}</span>
      </div>
      <p className="mt-5 break-words text-sm font-black text-[var(--text-main)]">{t.common.cost}: {costXp} XP</p>
    </article>
  );
}
