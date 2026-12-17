import { Mic, Search, X } from "lucide-react";
import type { FormEvent } from "react";
import { Button } from "./Button";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  onVoice?: () => void;
  listening?: boolean;
  voiceError?: string | null;
  placeholder?: string;
  compact?: boolean;
}

export function SearchBar({
  value,
  onChange,
  onSubmit,
  onVoice,
  listening = false,
  voiceError,
  placeholder = "Describe what you are looking for…",
  compact = false,
}: SearchBarProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit();
  }

  return (
    <div>
      <form
        aria-label="Product search"
        className={`flex flex-col gap-3 rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-3 shadow-[0_18px_40px_-24px_rgba(26,27,35,0.2)] focus-within:border-light-primary dark:border-dark-outline-variant dark:bg-dark-surface-container-lowest dark:focus-within:border-dark-primary sm:flex-row sm:items-center ${
          compact ? "sm:p-2" : "sm:p-4"
        }`}
        onSubmit={handleSubmit}
        role="search"
      >
        <label className="flex min-w-0 flex-1 items-center gap-3 px-2">
          <Search aria-hidden="true" className="h-5 w-5 shrink-0 text-light-primary dark:text-dark-primary" />
          <input
            aria-label="Search products"
            autoComplete="off"
            className="min-h-11 w-full border-0 bg-transparent p-0 text-body-md text-light-on-surface outline-none placeholder:text-light-on-surface-variant focus:ring-0 dark:text-dark-on-surface dark:placeholder:text-dark-on-surface-variant"
            onChange={(event) => onChange(event.target.value)}
            placeholder={placeholder}
            type="search"
            value={value}
          />
          {value && (
            <button
              aria-label="Clear search"
              className="rounded-full p-1 text-light-on-surface-variant hover:bg-light-surface-container dark:text-dark-on-surface-variant dark:hover:bg-dark-surface-container"
              onClick={() => onChange("")}
              type="button"
            >
              <X aria-hidden="true" className="h-4 w-4" />
            </button>
          )}
        </label>
        {onVoice && (
          <Button
            aria-pressed={listening}
            className={listening ? "voice-listening" : ""}
            onClick={onVoice}
            variant={listening ? "purchase" : "primary"}
          >
            <Mic aria-hidden="true" className="h-4 w-4" />
            {listening ? "Listening…" : "Speak to Search"}
          </Button>
        )}
        <Button type="submit" variant={onVoice ? "secondary" : "primary"}>
          <Search aria-hidden="true" className="h-4 w-4" />
          Search
        </Button>
      </form>
      {voiceError && (
        <p aria-live="polite" className="mt-2 text-sm text-light-error dark:text-dark-error" role="status">
          {voiceError}
        </p>
      )}
    </div>
  );
}
