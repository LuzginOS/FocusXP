"use client";

import Link from "next/link";
import { useAppSettings } from "./LanguageProvider";

const links = [
  { href: "/tasks", label: "Quests" },
  { href: "/stats", label: "Progress" },
  { href: "/rewards", label: "Rewards" },
  { href: "/chat", label: "Chat" },
  { href: "/info", label: "Info" },
] as const;

export function Navbar() {
  const { language, toggleLanguage } = useAppSettings();

  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <Link href="/" className="text-xl font-bold tracking-tight text-focus-900">Focus XP</Link>
        <div className="flex flex-wrap items-center gap-2 sm:justify-end">
          {links.map((link) => <Link key={link.href} href={link.href} className="rounded-md px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-focus-50 hover:text-focus-600">{link.label}</Link>)}
          <button type="button" onClick={toggleLanguage} className="rounded-md border border-focus-100 bg-focus-50 px-3 py-2 text-sm font-semibold text-focus-600 transition hover:bg-focus-100">EN / RU · {language}</button>
        </div>
      </nav>
    </header>
  );
}
