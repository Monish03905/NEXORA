import type { PropsWithChildren } from "react";

interface BadgeProps extends PropsWithChildren {
  tone?: "primary" | "success" | "warning" | "neutral";
}

const tones = {
  primary:
    "bg-light-primary/10 text-light-primary dark:bg-dark-primary/15 dark:text-dark-primary",
  success: "bg-success/10 text-success",
  warning: "bg-warning/10 text-warning",
  neutral:
    "bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant",
};

export function Badge({ children, tone = "neutral" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-mono text-mono-sm ${tones[tone]}`}
    >
      {children}
    </span>
  );
}
