import {
  ArrowRight,
  Check,
  GitCompareArrows,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Chip } from "../components/ui/Chip";
import { EmptyState } from "../components/ui/EmptyState";
import { ErrorState } from "../components/ui/ErrorState";
import { LoadingState } from "../components/ui/LoadingState";
import { ProductCard } from "../components/ui/ProductCard";
import { SearchBar } from "../components/ui/SearchBar";
import { useDemoProducts } from "../hooks/useCatalog";
import { useSpeechSearch } from "../hooks/useSpeechSearch";
import { useCommerceStore } from "../store/commerceStore";
import type { Product, ProductCategory } from "../types/catalog";
import { filterProducts, type ProductSort } from "../utils/search";

const categoryOptions: { id: ProductCategory | "all"; label: string }[] = [
  { id: "all", label: "All categories" },
  { id: "audio", label: "Spatial audio" },
  { id: "wearables", label: "Wearables" },
  { id: "footwear", label: "Footwear" },
  { id: "workspace", label: "Workspace" },
];

const speechLocales: Record<string, string> = {
  en: "en-US",
  hi: "hi-IN",
  es: "es-ES",
  fr: "fr-FR",
  ja: "ja-JP",
};

export function PredictionsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState<ProductSort>("recommended");
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const [filterError, setFilterError] = useState<string | null>(null);
  const { data: products, isPending, isError, refetch } = useDemoProducts();
  const addToCart = useCommerceStore((state) => state.addToCart);
  const recordSearch = useCommerceStore((state) => state.recordSearch);
  const language = useCommerceStore((state) => state.language);

  const currentCategory = searchParams.get("category") ?? "all";
  const selectedCategory = categoryOptions.some(
    (option) => option.id === currentCategory,
  )
    ? (currentCategory as ProductCategory | "all")
    : "all";
  const speech = useSpeechSearch(speechLocales[language] ?? "en-US", setQuery);
  const priceLimit = maxPrice.trim() ? Number(maxPrice) : null;
  const filtered = useMemo(() => {
    if (!products) return [];
    return filterProducts(products, {
      query,
      category: selectedCategory,
      maxPrice:
        priceLimit !== null && Number.isFinite(priceLimit) && priceLimit >= 0
          ? priceLimit
          : null,
      sort,
    });
  }, [products, query, selectedCategory, priceLimit, sort]);
  const compareProducts =
    products?.filter((product) => compareIds.includes(product.id)) ?? [];

  function submitSearch() {
    recordSearch(query);
    const next = new URLSearchParams(searchParams);
    if (query.trim()) next.set("q", query.trim());
    else next.delete("q");
    setSearchParams(next);
  }

  function setCategory(category: ProductCategory | "all") {
    const next = new URLSearchParams(searchParams);
    if (category === "all") next.delete("category");
    else next.set("category", category);
    setSearchParams(next);
  }

  function toggleCompare(productId: string) {
    setCompareIds((current) => {
      if (current.includes(productId)) return current.filter((id) => id !== productId);
      if (current.length >= 3) {
        setFilterError("Compare up to three demo products at a time.");
        return current;
      }
      setFilterError(null);
      return [...current, productId];
    });
  }

  function buyNow(product: Product) {
    addToCart(product.id);
    navigate("/cart?preview=1");
  }

  if (isPending) return <LoadingState />;
  if (isError || !products) {
    return (
      <ErrorState
        message="The local demo catalog could not be loaded."
        onRetry={() => void refetch()}
      />
    );
  }

  return (
    <div className="space-y-8">
      <header className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Badge tone="primary">Predicted product results · fixtures</Badge>
            <h1 className="mt-3 font-display text-headline-lg-mobile text-light-on-surface dark:text-dark-on-surface sm:text-headline-lg">
              Product discovery
            </h1>
            <p className="mt-2 max-w-2xl text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Filter the original NEXORA demo catalog. These results are local
              fixtures, not a live semantic search or verified availability.
            </p>
          </div>
          <Link className="inline-flex items-center gap-2 text-sm text-light-primary hover:underline dark:text-dark-primary" to="/">
            Back to Voice Search <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>

        <SearchBar
          compact
          onChange={setQuery}
          onSubmit={submitSearch}
          onVoice={speech.start}
          listening={speech.listening}
          voiceError={speech.error}
          value={query}
        />
      </header>

      <section className="rounded-xl border border-light-outline-variant bg-light-surface-container-low p-4 dark:border-dark-outline-variant dark:bg-dark-surface-container-low sm:p-5">
        <div className="flex items-center gap-2 font-display text-title-md text-light-on-surface dark:text-dark-on-surface">
          <SlidersHorizontal aria-hidden="true" className="h-4 w-4 text-light-primary dark:text-dark-primary" />
          Refine results
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {categoryOptions.map((option) => (
            <Chip
              key={option.id}
              onClick={() => setCategory(option.id)}
              selected={selectedCategory === option.id}
            >
              {option.label}
            </Chip>
          ))}
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-[minmax(160px,220px)_minmax(190px,240px)_1fr] sm:items-end">
          <label className="text-xs font-label text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Maximum demo price (USD)
            <input
              className="mt-1 block min-h-11 w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3 text-sm text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20 dark:border-dark-outline-variant dark:bg-dark-surface-container-lowest dark:text-dark-on-surface"
              min="0"
              onChange={(event) => setMaxPrice(event.target.value)}
              placeholder="No limit"
              type="number"
              value={maxPrice}
            />
          </label>
          <label className="text-xs font-label text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Sort products
            <select
              className="mt-1 block min-h-11 w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3 text-sm text-light-on-surface focus:border-light-primary focus:outline-none dark:border-dark-outline-variant dark:bg-dark-surface-container-lowest dark:text-dark-on-surface"
              onChange={(event) => setSort(event.target.value as ProductSort)}
              value={sort}
            >
              <option value="recommended">Recommended order</option>
              <option value="price-low">Price: low to high</option>
              <option value="price-high">Price: high to low</option>
            </select>
          </label>
          <p aria-live="polite" className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {filtered.length} demo {filtered.length === 1 ? "item" : "items"}
            {searchParams.get("deals") === "30d-low" && " · 30-day deal shortcut from prototype"}
          </p>
        </div>
        {filterError && (
          <p className="mt-3 text-sm text-light-error dark:text-dark-error" role="alert">
            {filterError}
          </p>
        )}
      </section>

      <section aria-labelledby="result-list-heading">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-title-lg text-light-on-surface dark:text-dark-on-surface" id="result-list-heading">
            {query ? `Matches for “${query}”` : "More AI-predicted matches across stores"}
          </h2>
          {compareIds.length > 0 && (
            <Button
              onClick={() => setCompareOpen(true)}
              variant="secondary"
            >
              <GitCompareArrows aria-hidden="true" className="h-4 w-4" />
              Compare ({compareIds.length})
            </Button>
          )}
        </div>

        {filtered.length === 0 ? (
          <EmptyState title="No demo products match those filters">
            <p>Try a shorter search, a different category, or a higher maximum price.</p>
            <Button
              className="mt-4"
              onClick={() => {
                setQuery("");
                setMaxPrice("");
                setCategory("all");
                setSearchParams({});
              }}
              variant="secondary"
            >
              Clear filters
            </Button>
          </EmptyState>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((product) => (
              <div className="flex flex-col" key={product.id}>
                <ProductCard
                  onAddToCart={(item) => addToCart(item.id)}
                  onBuyNow={buyNow}
                  product={product}
                />
                <button
                  aria-pressed={compareIds.includes(product.id)}
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-md py-2 text-xs font-label text-light-on-surface-variant hover:text-light-primary dark:text-dark-on-surface-variant dark:hover:text-dark-primary"
                  onClick={() => toggleCompare(product.id)}
                  type="button"
                >
                  {compareIds.includes(product.id) ? (
                    <Check aria-hidden="true" className="h-4 w-4" />
                  ) : (
                    <GitCompareArrows aria-hidden="true" className="h-4 w-4" />
                  )}
                  {compareIds.includes(product.id) ? "Selected to compare" : "Add to compare"}
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {compareOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm"
          onClick={() => setCompareOpen(false)}
          role="presentation"
        >
          <section
            aria-labelledby="compare-title"
            aria-modal="true"
            className="max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-light-outline-variant bg-light-surface p-5 shadow-2xl dark:border-dark-outline-variant dark:bg-dark-surface sm:p-7"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
          >
            <header className="flex items-center justify-between gap-3">
              <div>
                <p className="font-mono text-mono-sm uppercase tracking-[0.14em] text-light-primary dark:text-dark-primary">
                  Demo comparison
                </p>
                <h2 className="mt-1 font-display text-title-lg text-light-on-surface dark:text-dark-on-surface" id="compare-title">
                  Compare selected fixtures
                </h2>
              </div>
              <button
                aria-label="Close comparison"
                className="rounded-full p-2 hover:bg-light-surface-container dark:hover:bg-dark-surface-container"
                onClick={() => setCompareOpen(false)}
                type="button"
              >
                <X aria-hidden="true" />
              </button>
            </header>
            <p className="mt-2 text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Comparison fields come from local sample fixtures and are not independently verified.
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {compareProducts.map((product) => (
                <article className="rounded-lg border border-light-outline-variant p-4 dark:border-dark-outline-variant" key={product.id}>
                  <h3 className="font-display text-title-md text-light-on-surface dark:text-dark-on-surface">
                    {product.title}
                  </h3>
                  <dl className="mt-3 space-y-2 text-sm">
                    <div className="flex justify-between gap-3">
                      <dt className="text-light-on-surface-variant dark:text-dark-on-surface-variant">Category</dt>
                      <dd>{product.category}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-light-on-surface-variant dark:text-dark-on-surface-variant">Fixture price</dt>
                      <dd>${product.priceUsd.toFixed(2)} USD</dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
            <Button className="mt-5" onClick={() => setCompareOpen(false)} variant="secondary">
              Done
            </Button>
          </section>
        </div>
      )}
    </div>
  );
}
