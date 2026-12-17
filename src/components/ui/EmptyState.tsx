import { SearchX } from "lucide-react";
import type { PropsWithChildren } from "react";

export function EmptyState({
  title,
  children,
}: PropsWithChildren<{ title: string }>) {
  return (
    <div className="flex min-h-52 flex-col items-center justify-center rounded-xl border border-dashed border-light-outline-variant bg-light-surface-container-low p-gutter-xl text-center dark:border-dark-outline-variant dark:bg-dark-surface-container-low">
      <SearchX aria-hidden="true" className="mb-3 text-light-primary dark:text-dark-primary" />
      <h2 className="font-display text-title-lg text-light-on-surface dark:text-dark-on-surface">
        {title}
      </h2>
      <div className="mt-2 max-w-md text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
        {children}
      </div>
    </div>
  );
}
