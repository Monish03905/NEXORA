export function LoadingState({ label = "Loading demo catalog…" }: { label?: string }) {
  return (
    <div
      aria-live="polite"
      className="flex min-h-40 items-center justify-center gap-3 rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-gutter-xl text-light-on-surface-variant dark:border-dark-outline-variant dark:bg-dark-surface-container-lowest dark:text-dark-on-surface-variant"
      role="status"
    >
      <span className="h-5 w-5 animate-spin rounded-full border-2 border-light-outline-variant border-t-light-primary dark:border-dark-outline-variant dark:border-t-dark-primary" />
      {label}
    </div>
  );
}
