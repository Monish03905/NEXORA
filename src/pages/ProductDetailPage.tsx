import {
  ArrowLeft,
  Bell,
  Check,
  Copy,
  Heart,
  RotateCcw,
  RotateCw,
  ShoppingBag,
  Sparkles,
  Store,
} from "lucide-react";
import { lazy, Suspense, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Chip } from "../components/ui/Chip";
import { ErrorState } from "../components/ui/ErrorState";
import { LoadingState } from "../components/ui/LoadingState";
import { ProductCard } from "../components/ui/ProductCard";
import { useDemoProduct, useDemoProducts } from "../hooks/useCatalog";
import { useCommerceStore } from "../store/commerceStore";
import type { Product } from "../types/catalog";
import { formatDemoPrice } from "../utils/currency";
import { copyText } from "../utils/clipboard";

const SpatialPreview = lazy(() =>
  import("../components/SpatialPreview").then(({ SpatialPreview }) => ({
    default: SpatialPreview,
  })),
);

type PreviewAngle = "front" | "side" | "top" | "detail";
type PreviewLight = "daylight" | "warm" | "midnight";

const angleOptions: { id: PreviewAngle; label: string }[] = [
  { id: "front", label: "Front" },
  { id: "side", label: "Side profile" },
  { id: "top", label: "Top view" },
  { id: "detail", label: "Zoom detail" },
];

const finishes = ["Midnight Black", "Platinum Silver", "Smoky Blue"];

function ProductNotFound() {
  return (
    <ErrorState
      message="That product is not in the local demo catalog. Choose a product from the results page."
    />
  );
}

export function ProductDetailPage() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { data: product, isPending, isError, refetch } = useDemoProduct(productId);
  const { data: products } = useDemoProducts();
  const region = useCommerceStore((state) => state.region);
  const wishlist = useCommerceStore((state) => state.wishlist);
  const priceAlerts = useCommerceStore((state) => state.priceAlerts);
  const addToCart = useCommerceStore((state) => state.addToCart);
  const toggleWishlist = useCommerceStore((state) => state.toggleWishlist);
  const togglePriceAlert = useCommerceStore((state) => state.togglePriceAlert);
  const [angle, setAngle] = useState<PreviewAngle>("front");
  const [light, setLight] = useState<PreviewLight>("daylight");
  const [spin, setSpin] = useState(false);
  const [roomBackdrop, setRoomBackdrop] = useState(false);
  const [finish, setFinish] = useState(finishes[0]);
  const [showMerchants, setShowMerchants] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const isWishlisted = product ? wishlist.includes(product.id) : false;
  const hasAlert = product ? priceAlerts.includes(product.id) : false;

  async function copySummary(item: Product) {
    const text = `${item.title} — ${item.subtitle}. Sample fixture price: $${item.priceUsd.toFixed(2)} USD. Product information is not verified.`;
    try {
      await copyText(text);
      setMessage("Demo product summary copied.");
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Could not copy the product summary.",
      );
    }
  }

  if (isPending) return <LoadingState label="Loading demo product…" />;
  if (isError) {
    return (
      <ErrorState
        message="The local demo product could not be loaded."
        onRetry={() => void refetch()}
      />
    );
  }
  if (!product) return <ProductNotFound />;

  const related = (products ?? [])
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 3);

  return (
    <div className="space-y-10">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center justify-between gap-3">
        <Link className="inline-flex items-center gap-2 text-sm text-light-primary hover:underline dark:text-dark-primary" to="/predictions">
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          Back to Product Results
        </Link>
        <Badge tone="neutral">Product ID: {product.id} · demo fixture</Badge>
      </nav>

      <div className="grid gap-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
        <section className="space-y-4" aria-label="Illustrative spatial product preview">
          <div className={`stage-3d rounded-xl border border-light-outline-variant p-3 dark:border-dark-outline-variant sm:p-5 ${roomBackdrop ? "bg-gradient-to-b from-slate-200 to-slate-100 dark:from-slate-800 dark:to-slate-900" : "bg-light-surface-container-low dark:bg-dark-surface-container-low"}`}>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <Badge tone="primary">
                <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
                3D View · abstract preview
              </Badge>
              <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                NOT A PRODUCT MODEL
              </span>
            </div>
            <Suspense
              fallback={
                <div
                  aria-live="polite"
                  className="flex h-full min-h-72 items-center justify-center rounded-xl bg-light-surface-container-low text-sm text-light-on-surface-variant dark:bg-dark-surface-container-low dark:text-dark-on-surface-variant"
                  role="status"
                >
                  Loading abstract 3D preview…
                </div>
              }
            >
              <SpatialPreview
                angle={angle}
                light={light}
                roomBackdrop={roomBackdrop}
                spin={spin}
              />
            </Suspense>
            <p className="mt-3 text-center text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Abstract spatial visualization. No manufacturer 3D model or AR asset is present in this repository.
            </p>
          </div>

          <div className="rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-4 dark:border-dark-outline-variant dark:bg-dark-surface-container-lowest">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-title-md text-light-on-surface dark:text-dark-on-surface">
                Preview controls
              </h2>
              <button
                aria-pressed={spin}
                className="inline-flex min-h-9 items-center gap-2 rounded-full border border-light-outline-variant px-3 text-xs font-label hover:border-light-primary dark:border-dark-outline-variant dark:hover:border-dark-primary"
                onClick={() => setSpin((value) => !value)}
                type="button"
              >
                {spin ? <RotateCcw aria-hidden="true" className="h-4 w-4" /> : <RotateCw aria-hidden="true" className="h-4 w-4" />}
                {spin ? "Stop rotation" : "Auto-rotate preview"}
              </button>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {angleOptions.map((option) => (
                <Chip
                  key={option.id}
                  onClick={() => setAngle(option.id)}
                  selected={angle === option.id}
                >
                  {option.label}
                </Chip>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2" aria-label="Preview lighting">
                {(["daylight", "warm", "midnight"] as const).map((option) => (
                  <Chip
                    key={option}
                    onClick={() => setLight(option)}
                    selected={light === option}
                  >
                    {option === "midnight" ? "Midnight" : option}
                  </Chip>
                ))}
              </div>
              <button
                aria-pressed={roomBackdrop}
                className="rounded-md border border-light-outline-variant px-3 py-2 text-xs font-label hover:border-light-primary dark:border-dark-outline-variant dark:hover:border-dark-primary"
                onClick={() => setRoomBackdrop((value) => !value)}
                type="button"
              >
                {roomBackdrop ? "Use studio backdrop" : "Preview room backdrop"}
              </button>
            </div>
          </div>
        </section>

        <section className="space-y-5">
          <div>
            <Badge tone="success">{product.category} · sample catalog item</Badge>
            <h1 className="mt-3 font-display text-headline-lg-mobile text-light-on-surface dark:text-dark-on-surface sm:text-headline-lg">
              {product.title}
            </h1>
            <p className="mt-2 text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {product.subtitle}
            </p>
            <p className="mt-3 text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              The original prototype did not include a verified catalog service.
              Specifications, merchant details, and availability are not confirmed.
            </p>
          </div>

          <div className="rounded-xl border border-light-outline-variant bg-light-surface-container-low p-5 dark:border-dark-outline-variant dark:bg-dark-surface-container-low">
            <p className="font-mono text-headline-md font-bold tabular-nums text-light-on-surface dark:text-dark-on-surface">
              {formatDemoPrice(product.priceUsd, region)}
            </p>
            <p className="mt-1 text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Sample fixture price · approximate region conversion · not an offer
            </p>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              <Button
                onClick={() => {
                  addToCart(product.id);
                  navigate("/cart");
                }}
                variant="purchase"
              >
                <ShoppingBag aria-hidden="true" className="h-4 w-4" />
                Buy Now · preview
              </Button>
              <Button
                onClick={() => {
                  addToCart(product.id);
                  setMessage("Added to your local demo cart.");
                }}
                variant="secondary"
              >
                <ShoppingBag aria-hidden="true" className="h-4 w-4" />
                Add to Cart
              </Button>
            </div>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              <Button
                aria-pressed={isWishlisted}
                onClick={() => toggleWishlist(product.id)}
                variant="secondary"
              >
                <Heart aria-hidden="true" className="h-4 w-4" fill={isWishlisted ? "currentColor" : "none"} />
                {isWishlisted ? "Saved to Wishlist" : "Add to Wishlist"}
              </Button>
              <Button
                aria-pressed={hasAlert}
                onClick={() => {
                  togglePriceAlert(product.id);
                  setMessage(
                    hasAlert
                      ? "Local demo price-alert preference removed."
                      : "Local demo alert preference saved; no price feed is monitored.",
                  );
                }}
                variant="secondary"
              >
                <Bell aria-hidden="true" className="h-4 w-4" />
                {hasAlert ? "Alert Preference Saved" : "Save Price Alert"}
              </Button>
            </div>
          </div>

          <section className="space-y-3 rounded-xl border border-light-outline-variant p-5 dark:border-dark-outline-variant" aria-labelledby="variant-heading">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-title-md text-light-on-surface dark:text-dark-on-surface" id="variant-heading">
                Finish preview
              </h2>
              <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Visual selection only
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {finishes.map((option) => (
                <Chip
                  key={option}
                  onClick={() => setFinish(option)}
                  selected={finish === option}
                >
                  {finish === option && <Check aria-hidden="true" className="h-3.5 w-3.5" />}
                  {option}
                </Chip>
              ))}
            </div>
            <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Selected: {finish}. Variant availability and pricing are not connected to a catalog.
            </p>
          </section>

          <section className="rounded-xl border border-light-outline-variant p-5 dark:border-dark-outline-variant">
            <button
              aria-expanded={showMerchants}
              className="flex w-full items-center justify-between gap-3 text-left"
              onClick={() => setShowMerchants((value) => !value)}
              type="button"
            >
              <span className="flex items-center gap-2 font-display text-title-md text-light-on-surface dark:text-dark-on-surface">
                <Store aria-hidden="true" className="h-4 w-4 text-light-primary dark:text-dark-primary" />
                Seller comparison
              </span>
              <span className="text-xs text-light-primary dark:text-dark-primary">
                {showMerchants ? "Hide details" : "Show details"}
              </span>
            </button>
            {showMerchants && (
              <p className="mt-3 rounded-md bg-light-surface-container-low p-3 text-sm text-light-on-surface-variant dark:bg-dark-surface-container-low dark:text-dark-on-surface-variant">
                Seller feeds and ratings are not connected. The original screen's cross-site values are sample UI and are not shown as verified merchant offers here.
              </p>
            )}
          </section>

          <Button
            onClick={() => void copySummary(product)}
            variant="quiet"
          >
            <Copy aria-hidden="true" className="h-4 w-4" />
            Copy demo item summary
          </Button>
          {message && (
            <p aria-live="polite" className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" role="status">
              {message}
            </p>
          )}
        </section>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-products-heading">
          <div className="mb-4 flex items-end justify-between gap-3">
            <h2 className="font-display text-headline-md text-light-on-surface dark:text-dark-on-surface" id="related-products-heading">
              Related demo fixtures
            </h2>
            <Link className="text-sm text-light-primary hover:underline dark:text-dark-primary" to="/predictions">
              All results
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard
                key={item.id}
                onAddToCart={(selected) => addToCart(selected.id)}
                product={item}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
