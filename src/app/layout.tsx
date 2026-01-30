import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "LookedIn — Know Yourself, Move Forward",
  description:
    "A self-awareness app using Socratic questioning for accelerated personal growth",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <nav className="border-b border-[var(--color-border)] px-6 py-4">
          <div className="mx-auto flex max-w-4xl items-center justify-between">
            <Link href="/" className="text-xl font-bold text-[var(--color-primary)]">
              LookedIn
            </Link>
            <div className="flex gap-6 text-sm">
              <Link
                href="/journal"
                className="text-[var(--color-muted)] hover:text-[var(--color-foreground)]"
              >
                Journal
              </Link>
              <Link
                href="/insights"
                className="text-[var(--color-muted)] hover:text-[var(--color-foreground)]"
              >
                Insights
              </Link>
            </div>
          </div>
        </nav>
        <main className="mx-auto max-w-4xl px-6 py-8">{children}</main>
      </body>
    </html>
  );
}
