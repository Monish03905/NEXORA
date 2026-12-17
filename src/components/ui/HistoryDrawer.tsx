import { Heart, History, X } from "lucide-react";
import { Link } from "react-router-dom";
import { useCommerceStore } from "../../store/commerceStore";
import { demoProducts } from "../../mocks/products";
import { formatDemoPrice } from "../../utils/currency";
import { Button } from "./Button";
import { EmptyState } from "./EmptyState";
import { ProductArtwork } from "./ProductArtwork";

interface HistoryDrawerProps {
  onClose: () => void;
  onRunSearch: (query: string) => void;
}

export function HistoryDrawer({ onClose, onRunSearch }: HistoryDrawerProps) {
  const history = useCommerceStore((state) => state.searchHistory);
  const clearHistory = useCommerceStore((state) => state.clearSearchHistory);
  const wishlist = useCommerceStore((state) => state.wishlist);
  const region = useCommerceStore((state) => state.region);
  const savedProducts = demoProducts.filter((product) =>
    wishlist.includes(product.id),
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/35 backdrop-blur-sm"
      onClick={onClose}
      role="presentation"
    >
      <section
        aria-labelledby="history-drawer-title"
        aria-modal="true"
        className="flex h-full w-full max-w-lg flex-col overflow-y-auto border-l border-light-outline-variant bg-light-surface p-5 shadow-2xl dark:border-dark-outline-variant dark:bg-dark-surface sm:p-7"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
      >
        <header className="flex items-center justify-between border-b border-light-outline-variant pb-4 dark:border-dark-outline-variant">
          <div>
            <p className="font-mono text-mono-sm uppercase tracking-[0.16em] text-light-primary dark:text-dark-primary">
              Your device
            </p>
            <h2
              className="mt-1 font-display text-title-lg text-light-on-surface dark:text-dark-on-surface"
              id="history-drawer-title"
            >
              Search History & Wishlist
            </h2>
          </div>
          <button
            aria-label="Close history and wishlist"
            className="rounded-full p-2 hover:bg-light-surface-container dark:hover:bg-dark-surface-container"
            onClick={onClose}
            type="button"
          >
            <X aria-hidden="true" />
          </button>
        </header>

        <section className="py-5" aria-labelledby="recent-searches-heading">
          <div className="mb-3 flex items-center justify-between">
            <h3
              className="flex items-center gap-2 font-display text-title-md text-light-on-surface dark:text-dark-on-surface"
              id="recent-searches-heading"
            >
              <History aria-hidden="true" className="h-4 w-4" />
              Recent searches
            </h3>
            {history.length > 0 && (
              <button
                className="text-sm text-light-primary hover:underline dark:text-dark-primary"
                onClick={clearHistory}
                type="button"
              >
                Clear
              </button>
            )}
          </div>
          {history.length === 0 ? (
            <p className="rounded-lg bg-light-surface-container-low p-4 text-sm text-light-on-surface-variant dark:bg-dark-surface-container-low dark:text-dark-on-surface-variant">
              Searches you submit in this browser will appear here.
            </p>
          ) : (
            <ul className="space-y-2">
              {history.map((query) => (
                <li
                  className="flex items-center justify-between gap-3 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-3 dark:border-dark-outline-variant dark:bg-dark-surface-container-lowest"
                  key={query}
                >
                  <span className="min-w-0 truncate text-sm text-light-on-surface dark:text-dark-on-surface">
                    {query}
                  </span>
                  <Button
                    className="min-h-9 shrink-0 px-3 text-xs"
                    onClick={() => {
                      onRunSearch(query);
                      onClose();
                    }}
                    variant="secondary"
                  >
                    Search again
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="border-t border-light-outline-variant py-5 dark:border-dark-outline-variant" aria-labelledby="wishlist-heading">
          <h3
            className="mb-3 flex items-center gap-2 font-display text-title-md text-light-on-surface dark:text-dark-on-surface"
            id="wishlist-heading"
          >
            <Heart aria-hidden="true" className="h-4 w-4" />
            3D Wishlist
          </h3>
          {savedProducts.length === 0 ? (
            <EmptyState title="Your wishlist is empty">
              Save a demo product and it will be available here on this device.
            </EmptyState>
          ) : (
            <ul className="space-y-3">
              {savedProducts.map((product) => (
                <li
                  className="flex items-center gap-3 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-3 dark:border-dark-outline-variant dark:bg-dark-surface-container-lowest"
                  key={product.id}
                >
                  <ProductArtwork
                    className="h-16 w-16 shrink-0"
                    title={product.title}
                    visual={product.visual}
                  />
                  <div className="min-w-0 flex-1">
                    <Link
                      className="line-clamp-1 font-display text-sm text-light-on-surface hover:text-light-primary dark:text-dark-on-surface dark:hover:text-dark-primary"
                      onClick={onClose}
                      to={`/product/${product.id}`}
                    >
                      {product.title}
                    </Link>
                    <p className="mt-1 font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {formatDemoPrice(product.priceUsd, region)} · demo fixture
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </section>
    </div>
  );
}
