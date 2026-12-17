import { TriangleAlert } from "lucide-react";
import { Button } from "./Button";

interface ErrorStateProps {
  message: string;
  onRetry?: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div
      aria-live="assertive"
      className="flex min-h-40 flex-col items-center justify-center gap-3 rounded-xl border border-light-error/30 bg-light-error-container/40 p-gutter-xl text-center dark:border-dark-error/30 dark:bg-dark-error-container/20"
      role="alert"
    >
      <TriangleAlert aria-hidden="true" className="text-light-error dark:text-dark-error" />
      <p className="max-w-xl text-body-md text-light-on-surface dark:text-dark-on-surface">
        {message}
      </p>
      {onRetry && (
        <Button onClick={onRetry} variant="secondary">
          Try again
        </Button>
      )}
    </div>
  );
}
