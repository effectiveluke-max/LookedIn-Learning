export default function InsightsPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold">Insights</h1>
      <p className="text-[var(--color-muted)]">
        Patterns and themes emerging from your reflections.
      </p>
      <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-8 text-center text-[var(--color-muted)]">
        Insights will appear here as you have more conversations.
      </div>
    </div>
  );
}
