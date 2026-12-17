import type { ButtonHTMLAttributes, PropsWithChildren } from "react";

interface ChipProps
  extends PropsWithChildren,
    ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
}

export function Chip({
  children,
  selected = false,
  className = "",
  type = "button",
  ...props
}: ChipProps) {
  return (
    <button
      aria-pressed={selected}
      className={`inline-flex min-h-9 items-center justify-center gap-2 rounded-full border px-gutter-md py-gutter-xs font-label text-label-sm transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
        selected
          ? "border-light-primary bg-light-primary/10 text-light-primary dark:border-dark-primary dark:bg-dark-primary/15 dark:text-dark-primary"
          : "border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:border-light-primary dark:border-dark-outline-variant dark:bg-dark-surface-container-lowest dark:text-dark-on-surface-variant dark:hover:border-dark-primary"
      } ${className}`}
      type={type}
      {...props}
    >
      {children}
    </button>
  );
}
