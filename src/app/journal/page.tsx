export default function JournalPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold">Your Journal</h1>
      <p className="text-[var(--color-muted)]">
        Past conversations and the intentions you&apos;ve uncovered.
      </p>
      <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-8 text-center text-[var(--color-muted)]">
        No journal entries yet. Start a conversation to begin your journey.
      </div>
    </div>
  );
}
