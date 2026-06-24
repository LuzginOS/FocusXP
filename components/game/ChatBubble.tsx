import type { ChatMessage } from "@/lib/mockData";

type ChatBubbleProps = {
  message: ChatMessage;
};

export function ChatBubble({ message }: ChatBubbleProps) {
  const isUser = message.sender === "user";

  return (
    <div className={isUser ? "flex justify-end" : "flex justify-start"}>
      <div className={isUser
        ? "max-w-[82%] rounded-xl border-2 border-[var(--border-soft)] bg-[var(--accent-blue)]/25 p-3 text-sm font-semibold text-[var(--text-main)] shadow-pixel-sm"
        : "max-w-[82%] rounded-xl border-2 border-[var(--border-soft)] bg-[var(--bg-panel)] p-3 text-sm font-semibold text-[var(--text-main)] shadow-pixel-sm"}
      >
        {message.text}
      </div>
    </div>
  );
}
