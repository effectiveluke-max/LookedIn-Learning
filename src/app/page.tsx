import { ChatInterface } from "@/components/chat/chat-interface";

export default function HomePage() {
  return (
    <div className="flex flex-col gap-8">
      <section className="text-center">
        <h1 className="mb-2 text-3xl font-bold">What&apos;s on your mind?</h1>
        <p className="text-[var(--color-muted)]">
          Start a conversation. LookedIn will ask questions to help you uncover
          what matters most.
        </p>
      </section>
      <ChatInterface />
    </div>
  );
}
