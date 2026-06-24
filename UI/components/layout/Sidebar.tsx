"use client";

import { stats } from "@/lib/mockData";
import { calculateLevel } from "@/lib/xp";
import { useAppSettings } from "@/components/LanguageProvider";
import { CompanionPanel } from "@/components/game/CompanionPanel";
import { ProgressBar } from "@/components/ui/ProgressBar";

export function Sidebar() {
  const { balanceXp, t } = useAppSettings();
  const level = calculateLevel(balanceXp);

  return (
    <aside className="hidden lg:block">
      <div className="sticky top-24 space-y-4">
        <section className="rounded-2xl border-2 border-[var(--border-soft)] bg-[var(--bg-panel)] p-4 shadow-pixel">
          <p className="text-xs font-black uppercase tracking-[0.16em] text-[var(--text-soft)]">{t.sidebar.miniProfile}</p>
          <h2 className="mt-2 break-words text-xl font-black leading-tight">Lv. {level} Focus Farmer</h2>
          <p className="mt-1 break-words text-sm font-semibold leading-5 text-[var(--text-muted)]">{t.sidebar.farmRank}: Cozy Sprout</p>
          <div className="mt-4 space-y-3">
            <ProgressBar value={stats.energy} label={t.sidebar.energy} tone="gold" />
            <ProgressBar value={stats.focus} label={t.sidebar.focus} tone="green" />
          </div>
        </section>

        <CompanionPanel />
      </div>
    </aside>
  );
}
