"use client";

import { FormEvent, useState } from "react";
import { useAppSettings } from "@/components/LanguageProvider";
import { ChatBubble } from "@/components/game/ChatBubble";
import { PixelPanel } from "@/components/ui/PixelPanel";
import { chatMessages, type ChatMessage } from "@/lib/mockData";

export default function ChatPage() {
  const { t } = useAppSettings();
  const [messages, setMessages] = useState<ChatMessage[]>(chatMessages);
  const [draft, setDraft] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setMessages((current) => [...current, { id: Date.now(), sender: "user", text }, { id: Date.now() + 1, sender: "coach", text: t.chat.mockReply }]);
    setDraft("");
  }

  return (
    <div className="space-y-5">
      <PixelPanel eyebrow={t.chat.eyebrow} title={t.chat.title} className="bg-[var(--accent-blue)]/20"><p className="max-w-2xl break-words text-sm font-semibold leading-6 text-[var(--text-muted)]">{t.chat.description}</p></PixelPanel>
      <section className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_300px]">
        <PixelPanel title={t.chat.title}>
          <div className="flex min-h-[420px] flex-col justify-between gap-4">
            <div className="grid gap-3 rounded-xl border-2 border-amber-950/20 bg-[var(--bg-panel-strong)]/65 p-4">{messages.map((message) => <ChatBubble key={message.id} message={message} />)}</div>
            <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
              <input value={draft} onChange={(event) => setDraft(event.target.value)} placeholder={t.chat.inputPlaceholder} className="min-w-0 flex-1 rounded-sm border-2 border-[var(--border-soft)] bg-[var(--bg-panel-strong)] px-3 py-3 font-semibold outline-none transition focus:border-sky-700" />
              <button type="submit" className="rounded-sm border-2 border-[var(--border-soft)] bg-[var(--accent-blue)] px-5 py-3 text-sm font-black text-white shadow-pixel-sm transition hover:-translate-y-0.5 hover:bg-[var(--accent-blue)]/80">{t.common.send}</button>
            </form>
          </div>
        </PixelPanel>
        <div className="space-y-5">
          <PixelPanel title={t.chat.suggested} className="bg-[var(--accent-green)]/20"><div className="grid gap-2">{t.chat.suggestions.map((item) => <button key={item} type="button" onClick={() => setDraft(item)} className="break-words rounded-sm border-2 border-[var(--border-soft)] bg-[var(--bg-panel)] px-3 py-2 text-left text-sm font-black shadow-pixel-sm transition hover:-translate-y-0.5 hover:bg-[var(--bg-panel-strong)]">{item}</button>)}</div></PixelPanel>
          <PixelPanel title={t.chat.tips} className="bg-[var(--bg-elevated)]"><div className="grid gap-3">{t.chat.tipItems.map((item) => <p key={item} className="break-words rounded-sm bg-[var(--bg-panel-strong)]/75 px-3 py-2 text-sm font-semibold leading-6 text-[var(--text-muted)]">{item}</p>)}</div></PixelPanel>
        </div>
      </section>
    </div>
  );
}
