export default function Loading() {
  return (
    <div
      className="flex min-h-[80svh] flex-col items-center justify-center gap-6"
      role="status"
      aria-live="polite"
    >
      <span className="relative flex h-12 w-12 items-center justify-center">
        <span className="absolute inset-0 animate-spin rounded-full border border-line border-t-accent" />
        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
      </span>
      <p className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-muted">
        Caelum · loading
      </p>
      <span className="sr-only">Loading page</span>
    </div>
  );
}
