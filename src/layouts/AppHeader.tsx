import {
  History,
  Menu,
  Moon,
  ShoppingBag,
  Sun,
  X,
} from "lucide-react";
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useCommerceStore, selectCartCount } from "../store/commerceStore";
import type { LanguageCode, RegionCode } from "../types/catalog";
import { regions } from "../utils/currency";
import { translate } from "../utils/translations";
import { HistoryDrawer } from "../components/ui/HistoryDrawer";

const languages: { code: LanguageCode; label: string }[] = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिन्दी" },
  { code: "es", label: "Español" },
  { code: "fr", label: "Français" },
  { code: "ja", label: "日本語" },
];

const navigation = [
  { to: "/", key: "voiceSearch", end: true },
  { to: "/predictions", key: "predictions", end: false },
  { to: "/product/sony", key: "studio", end: false },
  { to: "/cart", key: "cart", end: false },
] as const;

export function AppHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const navigate = useNavigate();
  const region = useCommerceStore((state) => state.region);
  const language = useCommerceStore((state) => state.language);
  const theme = useCommerceStore((state) => state.theme);
  const setRegion = useCommerceStore((state) => state.setRegion);
  const setLanguage = useCommerceStore((state) => state.setLanguage);
  const toggleTheme = useCommerceStore((state) => state.toggleTheme);
  const cartCount = useCommerceStore(selectCartCount);
  const recordSearch = useCommerceStore((state) => state.recordSearch);

  function runSearch(query: string) {
    recordSearch(query);
    navigate(`/predictions?q=${encodeURIComponent(query)}`);
  }

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-light-outline-variant bg-light-surface/90 text-light-on-surface shadow-sm backdrop-blur-xl dark:border-dark-outline-variant dark:bg-dark-surface/90 dark:text-dark-on-surface">
        <div className="mx-auto flex min-h-16 max-w-spatial items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <button
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-light-outline-variant md:hidden dark:border-dark-outline-variant"
            onClick={() => setMobileOpen((open) => !open)}
            type="button"
          >
            {mobileOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>

          <Link
            aria-label="NEXORA home"
            className="flex shrink-0 items-center gap-2"
            to="/"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-light-primary font-display font-bold text-white dark:bg-dark-primary dark:text-dark-on-primary">
              N
            </span>
            <span className="font-display text-title-md font-bold tracking-[0.08em]">
              NEXORA
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex">
            {navigation.map((item) => (
              <NavLink
                className={({ isActive }) =>
                  `border-b-2 py-5 font-label text-label-lg transition-colors ${
                    isActive
                      ? "border-light-primary text-light-primary dark:border-dark-primary dark:text-dark-primary"
                      : "border-transparent text-light-on-surface-variant hover:text-light-on-surface dark:text-dark-on-surface-variant dark:hover:text-dark-on-surface"
                  }`
                }
                end={item.end}
                key={item.to}
                to={item.to}
              >
                {translate(language, item.key)}
              </NavLink>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <label className="sr-only" htmlFor="region-select">Select region and currency</label>
            <select
              className="max-w-[76px] rounded-full border border-light-outline-variant bg-light-surface-container-low px-2 py-2 text-xs text-light-on-surface focus:border-light-primary focus:outline-none sm:max-w-none dark:border-dark-outline-variant dark:bg-dark-surface-container-low dark:text-dark-on-surface"
              id="region-select"
              onChange={(event) => setRegion(event.target.value as RegionCode)}
              value={region}
            >
              {Object.entries(regions).map(([code, option]) => (
                <option key={code} value={code}>{option.label}</option>
              ))}
            </select>
            <label className="sr-only" htmlFor="language-select">Select language</label>
            <select
              className="hidden max-w-[105px] rounded-full border border-light-outline-variant bg-light-surface-container-low px-2 py-2 text-xs text-light-on-surface focus:border-light-primary focus:outline-none sm:block dark:border-dark-outline-variant dark:bg-dark-surface-container-low dark:text-dark-on-surface"
              id="language-select"
              onChange={(event) => setLanguage(event.target.value as LanguageCode)}
              value={language}
            >
              {languages.map((option) => (
                <option key={option.code} value={option.code}>{option.label}</option>
              ))}
            </select>
            <button
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-light-outline-variant bg-light-surface-container-low transition-colors hover:border-light-primary dark:border-dark-outline-variant dark:bg-dark-surface-container-low dark:hover:border-dark-primary"
              onClick={toggleTheme}
              type="button"
            >
              {theme === "light" ? <Moon aria-hidden="true" className="h-4 w-4" /> : <Sun aria-hidden="true" className="h-4 w-4" />}
            </button>
            <button
              aria-label="Open search history and wishlist"
              className="hidden h-10 w-10 items-center justify-center rounded-full border border-light-outline-variant bg-light-surface-container-low transition-colors hover:border-light-primary sm:inline-flex dark:border-dark-outline-variant dark:bg-dark-surface-container-low dark:hover:border-dark-primary"
              onClick={() => setHistoryOpen(true)}
              type="button"
            >
              <History aria-hidden="true" className="h-4 w-4" />
            </button>
            <Link
              aria-label={`Shopping cart, ${cartCount} items`}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-light-outline-variant bg-light-surface-container-low transition-colors hover:border-light-primary dark:border-dark-outline-variant dark:bg-dark-surface-container-low dark:hover:border-dark-primary"
              to="/cart"
            >
              <ShoppingBag aria-hidden="true" className="h-4 w-4" />
              <span className="absolute -right-1 -top-1 inline-flex min-h-5 min-w-5 items-center justify-center rounded-full bg-light-tertiary px-1 font-mono text-[10px] text-white dark:bg-dark-tertiary dark:text-dark-on-tertiary">
                {cartCount}
              </span>
            </Link>
          </div>
        </div>

        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-light-outline-variant bg-light-surface p-3 dark:border-dark-outline-variant dark:bg-dark-surface md:hidden"
          >
            {navigation.map((item) => (
              <NavLink
                className={({ isActive }) =>
                  `block rounded-md px-4 py-3 font-label text-label-lg ${
                    isActive
                      ? "bg-light-primary/10 text-light-primary dark:bg-dark-primary/15 dark:text-dark-primary"
                      : "text-light-on-surface dark:text-dark-on-surface"
                  }`
                }
                end={item.end}
                key={item.to}
                onClick={() => setMobileOpen(false)}
                to={item.to}
              >
                {translate(language, item.key)}
              </NavLink>
            ))}
            <button
              className="mt-1 flex w-full items-center gap-3 rounded-md px-4 py-3 text-left font-label text-label-lg text-light-on-surface dark:text-dark-on-surface"
              onClick={() => {
                setMobileOpen(false);
                setHistoryOpen(true);
              }}
              type="button"
            >
              <History aria-hidden="true" className="h-4 w-4" />
              {translate(language, "history")} & Wishlist
            </button>
            <label className="mt-2 block px-4 text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant" htmlFor="mobile-language-select">
              Language
            </label>
            <select
              className="mx-4 mt-1 rounded-md border border-light-outline-variant bg-light-surface-container-low px-3 py-2 text-sm dark:border-dark-outline-variant dark:bg-dark-surface-container-low"
              id="mobile-language-select"
              onChange={(event) => setLanguage(event.target.value as LanguageCode)}
              value={language}
            >
              {languages.map((option) => (
                <option key={option.code} value={option.code}>{option.label}</option>
              ))}
            </select>
          </nav>
        )}
      </header>

      {historyOpen && (
        <HistoryDrawer
          onClose={() => setHistoryOpen(false)}
          onRunSearch={runSearch}
        />
      )}
    </>
  );
}
