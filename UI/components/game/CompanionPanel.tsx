"use client";

import Image from "next/image";
import Link from "next/link";
import { stats } from "@/lib/mockData";
import { useAppSettings } from "@/components/LanguageProvider";
import { ProgressBar } from "@/components/ui/ProgressBar";

export function CompanionPanel() {
  const { t } = useAppSettings();

  return (
    <section className="rounded-2xl border-2 border-[var(--border-soft)] bg-[var(--bg-panel)] p-4 shadow-pixel transition hover:-translate-y-0.5 hover:bg-[var(--bg-panel-strong)]">
      <p className="text-xs font-black uppercase tracking-[0.16em] text-[var(--text-soft)]">{t.sidebar.companion}</p>
      <div className="mt-3 flex items-center gap-3">
        <div className="idle-bob relative grid size-24 shrink-0 place-items-center overflow-hidden rounded-2xl border-2 border-[var(--border-soft)] bg-[var(--bg-panel-strong)] p-1 shadow-pixel-sm transition hover:scale-[1.03]">
          <Image
            src="/assets/companion/companion-farmer.png"
            alt="Pixel farmer companion avatar"
            width={96}
            height={96}
            priority
            className="h-full w-full object-contain"
          />
        </div>
        <div className="min-w-0">
          <h2 className="break-words text-xl font-black leading-tight text-[var(--text-main)]">{t.companion.name}</h2>
          <p className="mt-1 break-words text-xs font-black uppercase tracking-[0.12em] text-[var(--text-muted)]">{t.sidebar.mood}: {t.companion.mood}</p>
        </div>
      </div>

      <div className="relative mt-4 rounded-xl border-2 border-[var(--border-soft)] bg-[var(--bg-panel-strong)] p-3 text-sm font-semibold leading-6 text-[var(--text-main)] shadow-pixel-sm before:absolute before:-top-2 before:left-8 before:size-3 before:rotate-45 before:border-l-2 before:border-t-2 before:border-[var(--border-soft)] before:bg-[var(--bg-panel-strong)] before:content-['']">
        {t.companion.speech}
      </div>
      <p className="mt-3 break-words text-xs font-bold leading-5 text-[var(--text-muted)]">{t.companion.line}</p>
      <div className="mt-4 space-y-3">
        <ProgressBar value={stats.energy} label={t.sidebar.energy} tone="gold" />
        <ProgressBar value={stats.focus} label={t.sidebar.focus} tone="green" />
      </div>
      <Link href="/chat" className="mt-4 inline-flex w-full justify-center rounded-lg border-2 border-[var(--border-soft)] bg-[var(--bg-panel-strong)] px-3 py-2 text-sm font-black text-[var(--text-main)] shadow-pixel-sm transition hover:-translate-y-0.5 hover:bg-[var(--bg-elevated)]">
        {t.nav.chat}
      </Link>
    </section>
  );
}
