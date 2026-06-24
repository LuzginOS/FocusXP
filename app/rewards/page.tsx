"use client";

import { useAppSettings } from "@/components/LanguageProvider";
import { RewardCard } from "@/components/game/RewardCard";
import { PixelPanel } from "@/components/ui/PixelPanel";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { bigReward, rewards } from "@/lib/mockData";

export default function RewardsPage() {
  const { balanceXp, t } = useAppSettings();

  return (
    <div className="space-y-5">
      <PixelPanel eyebrow={t.rewards.eyebrow} title={t.rewards.title} className="bg-[var(--accent-orange)]/20">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <p className="max-w-2xl break-words text-sm font-semibold leading-6 text-[var(--text-muted)]">{t.rewards.description}</p>
          <p className="rounded-sm border-2 border-[var(--border-soft)] bg-[var(--bg-panel)] px-4 py-2 text-sm font-black shadow-pixel-sm">{t.common.currentBalance}: {balanceXp} XP</p>
        </div>
      </PixelPanel>

      <PixelPanel title={t.rewards.bigRewards} eyebrow={t.rewards.treasureChest} className="bg-[var(--bg-elevated)]">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="min-w-0">
            <h3 className="break-words text-2xl font-black leading-tight text-[var(--text-main)]">{bigReward.title}</h3>
            <p className="mt-2 break-words text-sm font-semibold leading-6 text-[var(--text-muted)]">{bigReward.description}</p>
            <p className="mt-4 break-words text-sm font-black text-[var(--text-main)]">{t.common.cost}: {bigReward.costXp} XP</p>
            <div className="mt-4"><ProgressBar value={bigReward.progress} label={t.rewards.rewardProgress} tone="gold" /></div>
          </div>
          <div className="rounded-xl border-2 border-[var(--border-soft)] bg-[var(--bg-panel)] p-4 shadow-pixel-sm">
            <h4 className="font-black text-[var(--text-main)]">{t.common.requirements}</h4>
            <div className="mt-3 grid gap-2">{bigReward.requirements.map((requirement) => <p key={requirement} className="break-words rounded-sm bg-[var(--bg-panel-strong)]/80 px-3 py-2 text-sm font-bold leading-5 text-[var(--text-muted)]">{requirement}</p>)}</div>
          </div>
        </div>
      </PixelPanel>

      <PixelPanel title={t.rewards.catalog}>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{rewards.map((reward) => <RewardCard key={reward.id} {...reward} tag={reward.tag in t.categories ? t.categories[reward.tag as keyof typeof t.categories] : reward.tag} />)}</div>
      </PixelPanel>
    </div>
  );
}
