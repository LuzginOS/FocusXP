"use client";

import { scaleLimits, useAppSettings } from "@/components/LanguageProvider";

export function ScaleControl() {
  const { scale, setScale, increaseScale, decreaseScale, t } = useAppSettings();

  return (
    <div className="rounded-xl border-2 border-[var(--border-soft)] bg-[var(--bg-panel)] p-4 shadow-pixel-sm">
      <p className="text-sm font-black uppercase tracking-[0.16em] text-[var(--text-soft)]">{t.drawer.interfaceScale}</p>
      <div className="mt-3 flex items-center gap-2">
        <button type="button" onClick={decreaseScale} className="grid size-10 place-items-center rounded-md border-2 border-[var(--border-soft)] bg-[var(--bg-panel-strong)] text-xl font-black transition hover:-translate-y-0.5">-</button>
        <input
          type="number"
          min={scaleLimits.min}
          max={scaleLimits.max}
          step={scaleLimits.step}
          value={scale}
          onChange={(event) => setScale(Number(event.target.value))}
          className="min-w-0 flex-1 rounded-md border-2 border-[var(--border-soft)] bg-[var(--bg-panel-strong)] px-3 py-2 text-center text-sm font-black outline-none focus:border-[var(--accent-green-deep)]"
          aria-label={t.drawer.scale}
        />
        <span className="text-sm font-black">%</span>
        <button type="button" onClick={increaseScale} className="grid size-10 place-items-center rounded-md border-2 border-[var(--border-soft)] bg-[var(--bg-panel-strong)] text-xl font-black transition hover:-translate-y-0.5">+</button>
      </div>
      <p className="mt-2 text-xs font-bold text-[var(--text-muted)]">{scaleLimits.min}% - {scaleLimits.max}%</p>
    </div>
  );
}
