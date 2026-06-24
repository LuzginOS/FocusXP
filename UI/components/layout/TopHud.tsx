"use client";

import { stats, tasks } from "@/lib/mockData";
import { calculateLevel } from "@/lib/xp";
import { useAppSettings } from "@/components/LanguageProvider";

type TopHudProps = {
  compact: boolean;
};

export function TopHud({ compact }: TopHudProps) {
  const { completedCount, todayXp, balanceXp, t } = useAppSettings();
  const level = calculateLevel(balanceXp);

  const items = [
    { label: t.hud.level, value: `Lv. ${level}` },
    { label: t.hud.todayXp, value: `${todayXp} XP` },
    { label: t.hud.streak, value: `${stats.currentStreak}${t.hud.daysShort}` },
    { label: t.hud.completed, value: `${completedCount}/${tasks.length}` },
    { label: t.hud.balanceXp, value: `${balanceXp} XP` },
  ];

  return (
    <div className="min-w-0 overflow-x-auto pb-1 md:pb-0">
      <div className="flex min-w-max gap-2">
        {items.map((item) => (
          <div key={item.label} className={compact
            ? "grid h-12 min-w-24 place-items-center rounded-lg border-2 border-[var(--border-soft)] bg-[var(--bg-panel)] px-3 shadow-pixel-sm transition-all duration-300"
            : "grid h-16 min-w-28 place-items-center rounded-lg border-2 border-[var(--border-soft)] bg-[var(--bg-panel)] px-4 shadow-pixel-sm transition-all duration-300"}
          >
            <p className={compact
              ? "max-h-0 overflow-hidden text-[9px] font-black uppercase leading-none tracking-[0.12em] text-[var(--text-soft)]/0 transition-all duration-300"
              : "truncate text-[10px] font-black uppercase leading-4 tracking-[0.14em] text-[var(--text-soft)] transition-all duration-300"}
            >
              {item.label}
            </p>
            <p className={compact ? "truncate text-sm font-black leading-tight text-[var(--text-main)]" : "truncate text-base font-black leading-tight text-[var(--text-main)]"}>{item.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
