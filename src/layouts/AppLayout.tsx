import { Link, Outlet } from "react-router-dom";
import { useCommerceStore } from "../store/commerceStore";
import { translate } from "../utils/translations";
import { AppHeader } from "./AppHeader";
import { PrototypeNotice } from "../components/PrototypeNotice";

export function AppLayout() {
  const language = useCommerceStore((state) => state.language);

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface transition-colors dark:bg-dark-surface dark:text-dark-on-surface">
      <PrototypeNotice />
      <AppHeader />
      <main className="mx-auto min-h-[70vh] max-w-spatial px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <Outlet />
      </main>
      <footer className="border-t border-light-outline-variant bg-light-surface-container-low px-4 py-6 dark:border-dark-outline-variant dark:bg-dark-surface-container-low sm:px-6">
        <div className="mx-auto flex max-w-spatial flex-col gap-2 text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant sm:flex-row sm:items-center sm:justify-between">
          <p>NEXORA · Voice-first spatial commerce preview</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link className="hover:text-light-primary dark:hover:text-dark-primary" to="/predictions">
              {translate(language, "predictions")}
            </Link>
            <Link className="hover:text-light-primary dark:hover:text-dark-primary" to="/cart">
              {translate(language, "cart")}
            </Link>
            <a className="hover:text-light-primary dark:hover:text-dark-primary" href="/nexora_design_system.md">
              Design system
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
