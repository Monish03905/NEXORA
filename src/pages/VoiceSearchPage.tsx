import {
  ArrowRight,
  Armchair,
  AudioLines,
  Footprints,
  Mic,
  Sparkles,
  Watch,
} from "lucide-react";
import { useCallback, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { ErrorState } from "../components/ui/ErrorState";
import { LoadingState } from "../components/ui/LoadingState";
import { ProductArtwork } from "../components/ui/ProductArtwork";
import { ProductCard } from "../components/ui/ProductCard";
import { SearchBar } from "../components/ui/SearchBar";
import { useDemoProducts } from "../hooks/useCatalog";
import { useSpeechSearch } from "../hooks/useSpeechSearch";
import { useCommerceStore } from "../store/commerceStore";
import type { ProductCategory } from "../types/catalog";
import { formatDemoPrice } from "../utils/currency";

const categories: {
  id: ProductCategory;
  title: string;
  description: string;
  Icon: typeof AudioLines;
}[] = [
  { id: "audio", title: "Spatial Audio", description: "Headphones & speakers", Icon: AudioLines },
  { id: "footwear", title: "Performance Footwear", description: "Runners & sneakers", Icon: Footprints },
  { id: "wearables", title: "Smart Wearables", description: "Watches & trackers", Icon: Watch },
  { id: "workspace", title: "Studio & Workspace", description: "Lamps & seating", Icon: Armchair },
];

const prompts = [
  {
    label: "Carbon running shoes",
    query: "Carbon-plated running shoes in white and cobalt under $220",
    category: "footwear",
  },
  {
    label: "GPS smartwatch",
    query: "GPS smartwatch with long battery life",
    category: "wearables",
  },
  {
    label: "USB-C desk lamp",
    query: "Minimalist desk lamp with USB-C",
    category: "workspace",
  },
] satisfies { label: string; query: string; category: ProductCategory }[];

const languageToSpeechLocale: Record<string, string> = {
  en: "en-US",
  hi: "hi-IN",
  es: "es-ES",
  fr: "fr-FR",
  ja: "ja-JP",
};

export function VoiceSearchPage() {
  const [query, setQuery] = useState("");
  const [searchError, setSearchError] = useState<string | null>(null);
  const navigate = useNavigate();
  const { data: products, isPending, isError, refetch } = useDemoProducts();
  const region = useCommerceStore((state) => state.region);
  const language = useCommerceStore((state) => state.language);
  const cartAdd = useCommerceStore((state) => state.addToCart);
  const recordSearch = useCommerceStore((state) => state.recordSearch);
  const lastDemoCheckout = useCommerceStore((state) => state.lastDemoCheckout);

  const submitSearch = useCallback(
    (searchTerm = query, category?: ProductCategory) => {
      const trimmed = searchTerm.trim();
      if (!trimmed) {
        setSearchError("Enter a product description or choose a suggested prompt.");
        return;
      }
      setSearchError(null);
      recordSearch(trimmed);
      const params = new URLSearchParams({ q: trimmed });
      if (category) params.set("category", category);
      navigate(`/predictions?${params.toString()}`);
    },
    [navigate, query, recordSearch],
  );
  const onTranscript = useCallback((transcript: string) => {
    setQuery(transcript);
    setSearchError(null);
  }, []);
  const speech = useSpeechSearch(
    languageToSpeechLocale[language] ?? "en-US",
    onTranscript,
  );

  const featured = products?.find((product) => product.id === "sony");
  const categoryProducts = products?.slice(1, 5) ?? [];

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
    <div className="space-y-12 sm:space-y-16">
      {lastDemoCheckout && (
        <aside className="flex flex-col gap-3 rounded-xl border border-success/30 bg-success/5 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-title-md text-light-on-surface dark:text-dark-on-surface">
              Your demo checkout preview is saved on this device
            </p>
            <p className="mt-1 text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              This is local preview state only; no order or payment was made.
            </p>
          </div>
          <Link className="font-label text-sm text-light-primary hover:underline dark:text-dark-primary" to="/cart">
            Review cart
          </Link>
        </aside>
      )}

      <section className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
        <div className="space-y-6">
          <Badge tone="primary">
            <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
            Voice-led product discovery · Demo fixtures
          </Badge>
          <div>
            <h1 className="max-w-3xl font-display text-display-lg-mobile text-light-on-surface dark:text-dark-on-surface sm:text-display-lg">
              Describe what you need.{" "}
              <span className="text-light-primary dark:text-dark-primary">
                Explore the possibilities.
              </span>
            </h1>
            <p className="mt-4 max-w-2xl text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Start with a voice or typed search, then explore the original
              NEXORA product-discovery concepts. Search results below are local
              sample data—not a live AI or store search.
            </p>
          </div>

          <SearchBar
            onChange={(value) => {
              setQuery(value);
              setSearchError(null);
            }}
            onSubmit={() => submitSearch()}
            onVoice={speech.start}
            listening={speech.listening}
            voiceError={searchError ?? speech.error}
            placeholder="e.g. lightweight headphones for long flights under $350"
            value={query}
          />

          <div className="flex items-start gap-2 text-xs leading-5 text-light-on-surface-variant dark:text-dark-on-surface-variant">
            <Mic aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
            <p>
              {speech.supported
                ? "Voice input uses your browser's speech recognition and microphone permission."
                : "Voice input is not supported by this browser; typed search is available."}
            </p>
          </div>

          <div className="space-y-3">
            <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Try a sample prompt
            </p>
            <div className="flex flex-wrap gap-2">
              {prompts.map((prompt) => (
                <button
                  className="rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 text-left text-xs text-light-on-surface transition-colors hover:border-light-primary dark:border-dark-outline-variant dark:bg-dark-surface-container-lowest dark:text-dark-on-surface dark:hover:border-dark-primary"
                  key={prompt.label}
                  onClick={() => {
                    setQuery(prompt.query);
                    submitSearch(prompt.query, prompt.category);
                  }}
                  type="button"
                >
                  “{prompt.label}”
                </button>
              ))}
            </div>
          </div>

          {searchError && (
            <p aria-live="polite" className="text-sm text-light-error dark:text-dark-error" role="alert">
              {searchError}
            </p>
          )}

          <div className="flex flex-wrap gap-x-5 gap-y-2 border-t border-light-outline-variant pt-5 text-sm text-light-on-surface-variant dark:border-dark-outline-variant dark:text-dark-on-surface-variant">
            <Link className="inline-flex items-center gap-2 hover:text-light-primary dark:hover:text-dark-primary" to="/predictions?deals=30d-low">
              <AudioLines aria-hidden="true" className="h-4 w-4" />
              Explore the demo catalog
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <Link className="inline-flex items-center gap-2 hover:text-light-primary dark:hover:text-dark-primary" to="/cart">
              <span>Open your demo cart</span>
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {featured && (
          <article className="rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-4 shadow-[0_24px_64px_-32px_rgba(0,55,176,0.28)] dark:border-dark-outline-variant dark:bg-dark-surface-container-lowest sm:p-6">
            <div className="mb-3 flex items-center justify-between gap-3">
              <Badge tone="success">Featured demo fixture</Badge>
              <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                VOICE → DISCOVERY
              </span>
            </div>
            <Link
              aria-label={`View ${featured.title}`}
              className="block"
              to={`/product/${featured.id}`}
            >
              <ProductArtwork
                className="stage-3d h-64 w-full sm:h-80"
                title={featured.title}
                visual={featured.visual}
              />
            </Link>
            <div className="flex flex-col gap-4 pt-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="font-display text-title-lg text-light-on-surface dark:text-dark-on-surface">
                  {featured.title}
                </h2>
                <p className="mt-1 text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {featured.subtitle}
                </p>
                <p className="mt-3 font-mono text-mono-md font-bold tabular-nums text-light-on-surface dark:text-dark-on-surface">
                  {formatDemoPrice(featured.priceUsd, region)}
                  <span className="ml-2 text-xs font-normal text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    sample price
                  </span>
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  onClick={() => {
                    cartAdd(featured.id);
                    navigate("/cart");
                  }}
                  variant="secondary"
                >
                  Add to Cart
                </Button>
                <Link
                  className="inline-flex min-h-11 items-center justify-center rounded-md bg-light-tertiary px-4 font-label text-label-lg text-light-on-tertiary hover:bg-light-tertiary-container dark:bg-dark-tertiary dark:text-dark-on-tertiary dark:hover:bg-dark-tertiary-container"
                  to={`/product/${featured.id}`}
                >
                  Inspect in 3D
                </Link>
              </div>
            </div>
          </article>
        )}
      </section>

      <section aria-labelledby="categories-heading">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-mono-sm uppercase tracking-[0.16em] text-light-primary dark:text-dark-primary">
              Explore the catalog
            </p>
            <h2 className="mt-2 font-display text-headline-md text-light-on-surface dark:text-dark-on-surface" id="categories-heading">
              3D-ready categories
            </h2>
          </div>
          <Link className="inline-flex items-center gap-2 text-sm text-light-primary hover:underline dark:text-dark-primary" to="/predictions">
            Browse all fixtures <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map(({ id, title, description, Icon }) => (
            <Link
              className="group rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-4 transition duration-surface-enter hover:-translate-y-1 hover:border-light-primary dark:border-dark-outline-variant dark:bg-dark-surface-container-lowest dark:hover:border-dark-primary"
              key={id}
              to={`/predictions?category=${id}`}
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-light-primary/10 text-light-primary dark:bg-dark-primary/15 dark:text-dark-primary">
                <Icon aria-hidden="true" className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-display text-title-md text-light-on-surface dark:text-dark-on-surface">
                {title}
              </h3>
              <p className="mt-1 text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {description}
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-label text-light-primary dark:text-dark-primary">
                Explore demo items <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="discovery-heading">
        <div className="mb-5">
          <p className="font-mono text-mono-sm uppercase tracking-[0.16em] text-light-primary dark:text-dark-primary">
            Local sample data
          </p>
          <h2 className="mt-2 font-display text-headline-md text-light-on-surface dark:text-dark-on-surface" id="discovery-heading">
            More to discover
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categoryProducts.map((product) => (
            <ProductCard
              key={product.id}
              onAddToCart={(item) => cartAdd(item.id)}
              product={product}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
