import type { ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "secondary" | "purchase" | "quiet";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  fullWidth?: boolean;
}

const styles: Record<ButtonVariant, string> = {
  primary:
    "bg-light-primary text-light-on-primary hover:bg-light-primary-container dark:bg-dark-primary dark:text-dark-on-primary dark:hover:bg-dark-primary-container",
  secondary:
    "border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary dark:border-dark-outline-variant dark:bg-dark-surface-container-lowest dark:text-dark-on-surface dark:hover:border-dark-primary",
  purchase:
    "bg-light-tertiary text-light-on-tertiary hover:bg-light-tertiary-container dark:bg-dark-tertiary dark:text-dark-on-tertiary dark:hover:bg-dark-tertiary-container",
  quiet:
    "bg-transparent text-light-on-surface-variant hover:bg-light-surface-container-low dark:text-dark-on-surface-variant dark:hover:bg-dark-surface-container-low",
};

export function Button({
  variant = "primary",
  fullWidth = false,
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-gutter-md py-gutter-sm font-label text-label-lg transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary disabled:cursor-not-allowed disabled:opacity-50 ${styles[variant]} ${fullWidth ? "w-full" : ""} ${className}`}
      type={type}
      {...props}
    />
  );
}
