"use client";

import { QuestCard } from "@/components/game/QuestCard";
import { useAppSettings } from "@/components/LanguageProvider";

export function QuestBoardPreview() {
  const { quests, completeQuest, t } = useAppSettings();
  const previewQuests = quests.slice(0, 5);

  return (
    <div className="grid h-full min-h-0 gap-3 overflow-y-auto pr-1">
      {previewQuests.map((quest) => (
        <QuestCard key={quest.id} {...quest} onComplete={() => completeQuest(quest.id)} />
      ))}
      {previewQuests.length === 0 ? (
        <p className="rounded-xl border-2 border-dashed border-[var(--border-soft)] bg-[var(--bg-panel-strong)]/70 p-5 text-sm font-semibold text-[var(--text-muted)]">{t.quests.listTitle}</p>
      ) : null}
    </div>
  );
}
