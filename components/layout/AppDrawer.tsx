"use client";

import Link from "next/link";
import { useAppSettings } from "@/components/LanguageProvider";
import { ScaleControl } from "@/components/ui/ScaleControl";

type AppDrawerProps = {
  open: boolean;
  onClose: () => void;
};

const links = [
  { href: "/stats", key: "progress" },
  { href: "/rewards", key: "rewards" },
  { href: "/chat", key: "chat" },
  { href: "/info", key: "info" },
] as const;

export function AppDrawer({ open, onClose }: AppDrawerProps) {
  const { language, setLanguage, theme, setTheme, t } = useAppSettings();

  return (
    <>
      <div className={`fixed inset-0 z-40 bg-[var(--overlay)] backdrop-blur-[1px] transition-opacity duration-200 ${open ? "opacity-100" : "pointer-events-none opacity-0"}`} onClick={onClose} />
      <aside className={`fixed right-3 top-3 z-50 h-[calc(100vh-24px)] w-[min(380px,calc(100vw-24px))] overflow-y-auto rounded-2xl border-4 border-[var(--border-soft)] bg-[var(--bg-app)] p-5 shadow-[0_24px_80px_rgba(63,42,22,0.28)] transition-transform duration-300 ease-out ${open ? "translate-x-0" : "translate-x-[calc(100%+24px)]"}`}>
        <div className="flex items-center justify-between gap-3">
          <h2 className="break-words text-2xl font-black leading-tight">{t.nav.menu}</h2>
          <button type="button" onClick={onClose} className="rounded-md border-2 border-[var(--border-soft)] bg-[var(--bg-panel)] px-3 py-2 text-sm font-black shadow-pixel-sm transition hover:-translate-y-0.5 hover:bg-[var(--bg-panel-strong)]">{t.nav.close}</button>
        </div>

        <div className="mt-6 grid gap-3">
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={onClose} className="rounded-xl border-2 border-[var(--border-soft)] bg-[var(--bg-panel)] px-4 py-3 text-base font-black shadow-pixel-sm transition hover:-translate-y-0.5 hover:bg-[var(--bg-panel-strong)]">
              {t.nav[link.key]}
            </Link>
          ))}
        </div>

        <section className="mt-7 rounded-xl border-2 border-[var(--border-soft)] bg-[var(--bg-panel)] p-4 shadow-pixel-sm">
          <p className="text-sm font-black uppercase tracking-[0.16em] text-[var(--text-soft)]">{t.drawer.language}</p>
          <div className="mt-3 grid grid-cols-2 gap-2 rounded-lg bg-[var(--bg-elevated)] p-1">
            {(["en", "ru"] as const).map((option) => (
              <button key={option} type="button" onClick={() => setLanguage(option)} className={language === option ? "rounded-md border-2 border-[var(--accent-green-deep)] bg-[var(--accent-green)]/45 px-3 py-2 text-sm font-black shadow-pixel-sm" : "rounded-md border-2 border-transparent px-3 py-2 text-sm font-black text-[var(--text-muted)] transition hover:bg-[var(--bg-panel-strong)]/70"}>{option.toUpperCase()}</button>
            ))}
          </div>
        </section>

        <div className="mt-4"><ScaleControl /></div>

        <section className="mt-4 rounded-xl border-2 border-[var(--border-soft)] bg-[var(--bg-panel-strong)] p-4 text-[var(--text-main)] shadow-pixel-sm">
          <p className="text-sm font-black uppercase tracking-[0.16em] text-[var(--text-soft)]">{t.drawer.theme}</p>
          <div className="mt-3 grid grid-cols-2 gap-2 rounded-lg bg-[var(--bg-elevated)] p-1">
            {(["light", "dark"] as const).map((option) => (
              <button key={option} type="button" onClick={() => setTheme(option)} className={theme === option ? "rounded-md border-2 border-[var(--border-main)] bg-[var(--accent-orange)]/30 px-3 py-2 text-sm font-black text-[var(--text-main)] shadow-pixel-sm" : "rounded-md border-2 border-transparent px-3 py-2 text-sm font-black text-[var(--text-soft)] transition hover:bg-[var(--bg-panel-strong)]"}>{option === "light" ? t.drawer.light : t.drawer.dark}</button>
            ))}
          </div>
        </section>
      </aside>
    </>
  );
}
