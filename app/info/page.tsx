"use client";

import { useAppSettings } from "@/components/LanguageProvider";
import { PixelPanel } from "@/components/ui/PixelPanel";

export default function InfoPage() {
  const { t } = useAppSettings();

  return (
    <div className="space-y-5">
      <PixelPanel eyebrow={t.info.eyebrow} title={t.info.title} className="bg-[var(--bg-elevated)]"><p className="max-w-3xl break-words text-sm font-semibold leading-6 text-[var(--text-muted)]">{t.info.description}</p></PixelPanel>
      <section className="grid gap-4 md:grid-cols-2">{t.info.sections.map((section) => <PixelPanel key={section.title} title={section.title}><p className="break-words text-sm font-semibold leading-6 text-[var(--text-muted)]">{section.text}</p></PixelPanel>)}</section>
    </div>
  );
}
