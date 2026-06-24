"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAppSettings } from "@/components/LanguageProvider";
import { AppDrawer } from "@/components/layout/AppDrawer";
import { Sidebar } from "@/components/layout/Sidebar";
import { TopHud } from "@/components/layout/TopHud";

type AppShellProps = {
  children: React.ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scale, t } = useAppSettings();
  const contentScale = scale / 100;

  useEffect(() => {
    const updateScrolled = () => setScrolled(window.scrollY > 16);
    updateScrolled();
    window.addEventListener("scroll", updateScrolled, { passive: true });
    return () => window.removeEventListener("scroll", updateScrolled);
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[var(--bg-page)] text-[var(--text-main)]">
      <header className={`sticky top-0 z-50 border-b-4 border-[var(--border-soft)] bg-[var(--bg-app)]/95 shadow-pixel backdrop-blur transition-all duration-300 ${scrolled ? "py-1" : "py-2"}`}>
        <nav className="mx-auto grid max-w-7xl grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className={`rounded-lg border-2 border-[var(--border-main)] bg-[var(--bg-panel)] px-3 font-black tracking-tight shadow-pixel-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-green-deep)] hover:bg-[var(--bg-panel-strong)] hover:shadow-[0_0_0_4px_rgba(187,247,208,0.45),3px_3px_0_rgba(92,64,35,0.18)] ${scrolled ? "py-1.5 text-lg" : "py-2.5 text-xl sm:text-2xl"}`}
          >
            Focus XP
          </Link>

          <div className="min-w-0 justify-self-center">
            <TopHud compact={scrolled} />
          </div>

          <div className="flex items-center gap-2 justify-self-end">
            <Link href="/tasks" className={`hidden rounded-lg border-2 border-[var(--border-main)] bg-[var(--accent-green)]/35 font-black shadow-pixel-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--bg-panel-strong)] sm:inline-flex ${scrolled ? "px-3 py-1.5 text-xs" : "px-4 py-2 text-sm"}`}>{t.nav.quests}</Link>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className={`rounded-lg border-2 border-[var(--border-main)] bg-[var(--bg-panel)] font-black shadow-pixel-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--bg-panel-strong)] ${scrolled ? "px-3 py-1.5 text-xs" : "px-4 py-2 text-sm"}`}
              aria-label={t.nav.menu}
            >
              {t.nav.menu}
            </button>
          </div>
        </nav>
      </header>

      <div className="mx-auto grid max-w-7xl gap-5 px-4 py-5 sm:px-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:px-8">
        <Sidebar />
        <main
          className="min-w-0 origin-top-left transition-transform duration-200"
          style={{ transform: `scale(${contentScale})`, width: `${100 / contentScale}%` }}
        >
          {children}
        </main>
      </div>

      <AppDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </div>
  );
}
