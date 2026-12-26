export default function Loading() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-10" role="status" aria-live="polite">
      <span className="sr-only">Loading…</span>
      <div className="mb-6 h-7 w-48 animate-pulse rounded bg-neutral-200" />
      <div className="space-y-3">
        <div className="h-4 w-full animate-pulse rounded bg-neutral-200" />
        <div className="h-4 w-5/6 animate-pulse rounded bg-neutral-200" />
        <div className="h-4 w-4/5 animate-pulse rounded bg-neutral-200" />
        <div className="h-4 w-2/3 animate-pulse rounded bg-neutral-200" />
      </div>
    </main>
  );
}
