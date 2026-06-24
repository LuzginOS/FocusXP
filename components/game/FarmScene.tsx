"use client";

import { stats } from "@/lib/mockData";
import { useAppSettings } from "@/components/LanguageProvider";
import { ProgressBar } from "@/components/ui/ProgressBar";

type ZoneTone = "field" | "barn" | "grove" | "pond";

const zones: Array<{ key: "Study" | "Project" | "Health" | "Recovery"; tone: ZoneTone }> = [
  { key: "Study", tone: "field" },
  { key: "Project", tone: "barn" },
  { key: "Health", tone: "grove" },
  { key: "Recovery", tone: "pond" },
];

export function FarmScene() {
  const { completedCount, quests, t } = useAppSettings();

  return (
    <div className="grid h-full min-h-0 gap-4 xl:grid-cols-[minmax(0,1fr)_280px]">
      <div className="min-w-0 rounded-3xl border-2 border-[var(--border-soft)] bg-[var(--accent-green)]/30 p-4 shadow-pixel-sm">
        <div className="grid h-full min-h-[360px] gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {zones.map((zone) => (
            <WorldZone key={zone.key} title={t.home.zones[zone.key]} tone={zone.tone} />
          ))}
        </div>
      </div>

      <div className="grid content-start gap-4">
        <div className="rounded-2xl border-2 border-[var(--border-soft)] bg-[var(--bg-panel)] p-4 shadow-pixel-sm">
          <p className="text-xs font-black uppercase tracking-[0.16em] text-[var(--text-soft)]">{t.home.currentGoal}</p>
          <h3 className="mt-2 break-words text-xl font-black leading-tight text-[var(--text-main)]">{t.goal.title}</h3>
          <div className="mt-4">
            <ProgressBar value={43} label={t.goal.progress} tone="gold" />
          </div>
        </div>

        <div className="grid gap-3 rounded-2xl border-2 border-[var(--border-soft)] bg-[var(--bg-panel)] p-4 shadow-pixel-sm">
          <SceneMetric label={t.home.sceneMetrics.completed} value={`${completedCount} / ${quests.length}`} />
          <SceneMetric label={t.home.sceneMetrics.energy} value={`${stats.energy}%`} />
          <SceneMetric label={t.home.sceneMetrics.focus} value={`${stats.focus}%`} />
        </div>
      </div>
    </div>
  );
}

function WorldZone({ title, tone }: { title: string; tone: ZoneTone }) {
  const tones = {
    field: "bg-[var(--accent-green)]/35 before:bg-[var(--accent-green-deep)] after:bg-[var(--accent-green)]/45",
    barn: "bg-[var(--accent-clay)]/25 before:bg-[var(--accent-clay)] after:bg-[var(--accent-clay)]/40",
    grove: "bg-[var(--accent-green)]/25 before:bg-[var(--accent-green-deep)] after:bg-[var(--accent-green)]/35",
    pond: "bg-[var(--accent-blue)]/25 before:bg-[var(--accent-blue)] after:bg-[var(--accent-blue)]/35",
  };

  return (
    <div className={`relative flex min-h-36 min-w-0 flex-col justify-end overflow-hidden rounded-2xl border-2 border-[var(--border-soft)] p-3 shadow-pixel-sm before:absolute before:left-4 before:top-4 before:h-12 before:w-16 before:rounded-sm before:content-[''] after:absolute after:bottom-16 after:left-5 after:right-5 after:h-3 after:rounded-full after:content-[''] ${tones[tone]}`}>
      <p className="relative z-10 break-words rounded-lg bg-[var(--bg-panel-strong)]/90 px-3 py-2 text-center text-sm font-black leading-5 text-[var(--text-main)] shadow-pixel-sm">{title}</p>
    </div>
  );
}

function SceneMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0 rounded-xl bg-[var(--bg-panel-strong)]/80 px-3 py-2">
      <p className="break-words text-xs font-black uppercase leading-4 tracking-[0.12em] text-[var(--text-soft)]">{label}</p>
      <p className="break-words text-lg font-black leading-tight text-[var(--text-main)]">{value}</p>
    </div>
  );
}
