"use client";

import { FormEvent, useState } from "react";
import { useAppSettings } from "@/components/LanguageProvider";
import { QuestCard } from "@/components/game/QuestCard";
import { PixelPanel } from "@/components/ui/PixelPanel";
import { categories, type Category } from "@/lib/mockData";

export default function QuestsPage() {
  const { quests, addQuest, completeQuest, t } = useAppSettings();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<Category>("Study");
  const [xp, setXp] = useState(100);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    addQuest(title, category, xp);
    setTitle("");
    setCategory("Study");
    setXp(100);
  }

  return (
    <div className="space-y-5">
      <PixelPanel eyebrow={t.quests.eyebrow} title={t.quests.title} className="bg-[var(--bg-elevated)]">
        <p className="max-w-2xl break-words text-sm font-semibold leading-6 text-[var(--text-muted)]">{t.quests.description}</p>
      </PixelPanel>

      <PixelPanel title={t.quests.formTitle}>
        <form onSubmit={handleSubmit} className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_190px_140px_auto] lg:items-end">
          <label className="grid min-w-0 gap-2 text-sm font-black text-[var(--text-main)]">
            {t.common.title}
            <input value={title} onChange={(event) => setTitle(event.target.value)} placeholder={t.quests.titlePlaceholder} className="min-w-0 rounded-sm border-2 border-[var(--border-soft)] bg-[var(--bg-panel-strong)] px-3 py-2 font-semibold outline-none transition focus:border-[var(--accent-green-deep)]" />
          </label>
          <label className="grid gap-2 text-sm font-black text-[var(--text-main)]">
            {t.common.category}
            <select value={category} onChange={(event) => setCategory(event.target.value as Category)} className="rounded-sm border-2 border-[var(--border-soft)] bg-[var(--bg-panel-strong)] px-3 py-2 font-semibold outline-none transition focus:border-[var(--accent-green-deep)]">
              {categories.map((item) => <option key={item} value={item}>{t.categories[item]}</option>)}
            </select>
          </label>
          <label className="grid gap-2 text-sm font-black text-[var(--text-main)]">
            {t.common.xp}
            <input type="number" min="1" value={xp} onChange={(event) => setXp(Number(event.target.value))} className="rounded-sm border-2 border-[var(--border-soft)] bg-[var(--bg-panel-strong)] px-3 py-2 font-semibold outline-none transition focus:border-[var(--accent-green-deep)]" />
          </label>
          <button type="submit" className="rounded-sm border-2 border-[var(--border-soft)] bg-[var(--accent-green-deep)] px-5 py-2.5 text-sm font-black text-white shadow-pixel-sm transition hover:-translate-y-0.5 hover:bg-[var(--accent-green)]">{t.common.addQuest}</button>
        </form>
      </PixelPanel>

      <PixelPanel title={t.quests.listTitle}>
        <div className="grid gap-3">
          {quests.map((quest) => <QuestCard key={quest.id} {...quest} onComplete={() => completeQuest(quest.id)} />)}
        </div>
      </PixelPanel>
    </div>
  );
}
