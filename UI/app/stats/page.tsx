"use client";

import { useAppSettings } from "@/components/LanguageProvider";
import { GoalIsland } from "@/components/game/GoalIsland";
import { PixelPanel } from "@/components/ui/PixelPanel";
import { PixelStatCard } from "@/components/ui/PixelStatCard";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { categoryStats, stats, tasks } from "@/lib/mockData";
import { calculateCompletedXp } from "@/lib/stats";
import { calculateLevel, getXpForNextLevel } from "@/lib/xp";

export default function ProgressPage() {
  const { quests, completedCount, balanceXp, t } = useAppSettings();
  const completedXp = calculateCompletedXp(quests);
  const level = calculateLevel(balanceXp);
  const nextLevelXp = getXpForNextLevel(balanceXp);
  const weeklyTotal = stats.weeklyXp.reduce((total, xp) => total + xp, 0);

  return (
    <div className="space-y-5">
      <PixelPanel eyebrow={t.progress.eyebrow} title={t.progress.title} className="bg-[var(--accent-green)]/20">
        <p className="max-w-2xl break-words text-sm font-semibold leading-6 text-[var(--text-muted)]">{t.progress.description}</p>
      </PixelPanel>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <PixelStatCard label={t.progress.totalXp} value={`${balanceXp} XP`} detail={`${completedXp} XP ${t.common.completed.toLowerCase()}`} tone="gold" />
        <PixelStatCard label={t.progress.currentLevel} value={`Lv. ${level}`} detail={`${nextLevelXp} ${t.progress.nextLevel}`} tone="leaf" />
        <PixelStatCard label={t.progress.weeklyProgress} value={`${weeklyTotal} XP`} detail={`${Math.round((weeklyTotal / stats.weeklyGoal) * 100)}% ${t.progress.weeklyGoal}`} tone="sky" />
        <PixelStatCard label={t.progress.completedQuests} value={`${completedCount} / ${tasks.length}`} detail={t.sidebar.todaySummary} tone="soil" />
      </section>

      <section className="grid gap-5 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <PixelPanel title={t.progress.weeklyProgress}>
          <div className="space-y-4">
            <ProgressBar value={weeklyTotal} max={stats.weeklyGoal} label={`${weeklyTotal} / ${stats.weeklyGoal} XP`} tone="green" />
            <div className="flex h-44 items-end gap-3">
              {stats.weeklyXp.map((xp, index) => (
                <div key={`${xp}-${index}`} className="flex min-w-0 flex-1 flex-col items-center gap-2">
                  <div className="w-full rounded-sm border-2 border-amber-950/20 bg-[var(--accent-green-deep)] transition-all" style={{ height: `${Math.max((xp / Math.max(...stats.weeklyXp)) * 100, 10)}%` }} />
                  <span className="text-xs font-black text-[var(--text-muted)]">D{index + 1}</span>
                </div>
              ))}
            </div>
          </div>
        </PixelPanel>

        <PixelPanel title={t.progress.categoryBalance}>
          <div className="grid gap-4 sm:grid-cols-2">
            {categoryStats.map((item) => <ProgressBar key={item.category} value={item.xp} max={item.maxXp} label={`${t.categories[item.category]} · ${item.xp} / ${item.maxXp} XP`} tone="gold" />)}
          </div>
        </PixelPanel>
      </section>

      <PixelPanel title={t.progress.journeyGoal} eyebrow={t.progress.longTermGoal} className="bg-[var(--accent-blue)]/20">
        <GoalIsland />
      </PixelPanel>
    </div>
  );
}
