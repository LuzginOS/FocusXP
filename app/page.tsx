"use client";

import Link from "next/link";
import { useState, type TouchEvent } from "react";
import { useAppSettings } from "@/components/LanguageProvider";
import { FarmScene } from "@/components/game/FarmScene";
import { QuestBoardPreview } from "@/components/game/QuestBoardPreview";
import { PixelPanel } from "@/components/ui/PixelPanel";

export default function HomePage() {
  const { t } = useAppSettings();
  const [activePanel, setActivePanel] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const panels = [
    { label: t.home.mainScene, content: <FarmScene /> },
    { label: t.home.questPreview, content: <QuestBoardPreview /> },
  ];

  function goNext() {
    setActivePanel((current) => (current + 1) % panels.length);
  }

  function goPrev() {
    setActivePanel((current) => (current - 1 + panels.length) % panels.length);
  }

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    if (touchStart === null) {
      return;
    }

    const delta = event.changedTouches[0].clientX - touchStart;
    if (Math.abs(delta) > 48) {
      if (delta < 0) {
        goNext();
      } else {
        goPrev();
      }
    }
    setTouchStart(null);
  }

  return (
    <div className="grid h-full min-h-[620px] grid-rows-[minmax(0,1fr)_auto] gap-4 lg:h-full lg:min-h-0">
      <PixelPanel className="min-h-0 bg-[var(--accent-green)]/20 p-4 sm:p-5" eyebrow={panels[activePanel].label} title={activePanel === 0 ? t.home.progressFarm : t.home.todayQuests}>
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl break-words text-sm font-semibold leading-6 text-[var(--text-muted)]">{t.home.subtitle}</p>
          <div className="flex shrink-0 gap-2">
            <button type="button" onClick={goPrev} className="rounded-md border-2 border-[var(--border-soft)] bg-[var(--bg-panel)] px-3 py-2 text-sm font-black shadow-pixel-sm transition hover:-translate-y-0.5">Prev</button>
            <button type="button" onClick={goNext} className="rounded-md border-2 border-[var(--border-soft)] bg-[var(--bg-panel)] px-3 py-2 text-sm font-black shadow-pixel-sm transition hover:-translate-y-0.5">Next</button>
          </div>
        </div>

        <div
          className="h-[calc(100vh-270px)] min-h-[420px] overflow-hidden lg:h-[calc(100vh-270px)] lg:min-h-[420px]"
          onTouchStart={(event) => setTouchStart(event.touches[0].clientX)}
          onTouchEnd={handleTouchEnd}
        >
          {panels[activePanel].content}
        </div>
      </PixelPanel>

      <div className="flex flex-col gap-3 rounded-2xl border-2 border-[var(--border-soft)] bg-[var(--bg-panel)]/80 p-3 shadow-pixel-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center justify-center gap-2">
          {panels.map((panel, index) => (
            <button
              key={panel.label}
              type="button"
              onClick={() => setActivePanel(index)}
              className={index === activePanel ? "size-3 rounded-full bg-[var(--accent-green-deep)] ring-4 ring-[var(--accent-green)]/35" : "size-3 rounded-full bg-[var(--accent-orange)]/45 transition hover:bg-[var(--accent-orange)]"}
              aria-label={`${t.home.dots} ${index + 1}`}
            />
          ))}
        </div>
        <div className="grid gap-2 sm:grid-cols-3">
          <ActionLink href="/tasks" label={t.common.openQuests} />
          <ActionLink href="/rewards" label={t.common.openRewards} />
          <ActionLink href="/chat" label={t.common.openChat} />
        </div>
      </div>
    </div>
  );
}

function ActionLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="rounded-md border-2 border-amber-950/20 bg-[var(--bg-panel-strong)]/85 px-3 py-2 text-center text-sm font-black shadow-pixel-sm transition hover:-translate-y-0.5 hover:bg-[var(--bg-panel-strong)]">
      {label}
    </Link>
  );
}
