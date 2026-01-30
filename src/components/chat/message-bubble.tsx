import type { Message } from "@/types/chat";

export function MessageBubble({ message }: { message: Message }) {
  const isUser = message.role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
          isUser
            ? "bg-[var(--color-primary)] text-white"
            : "bg-[var(--color-surface)] border border-[var(--color-border)]"
        }`}
      >
        {message.content}
      </div>
    </div>
  );
}
