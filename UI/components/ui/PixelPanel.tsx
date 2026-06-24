import type { ReactNode } from "react";

type PixelPanelProps = {
  children: ReactNode;
  className?: string;
  title?: string;
  eyebrow?: string;
};

export function PixelPanel({ children, className = "", title, eyebrow }: PixelPanelProps) {
  return (
    <section className={`pixel-panel min-w-0 rounded-xl border-2 border-[var(--border-main)] bg-[var(--bg-panel)] p-4 shadow-pixel ${className}`}>
      {eyebrow ? <p className="break-words text-xs font-bold uppercase leading-5 tracking-[0.16em] text-[var(--text-soft)]">{eyebrow}</p> : null}
      {title ? <h2 className="mt-1 break-words text-xl font-black leading-tight tracking-tight text-[var(--text-main)] sm:text-2xl">{title}</h2> : null}
      <div className={title || eyebrow ? "mt-4 min-w-0" : "min-w-0"}>{children}</div>
    </section>
  );
}
