import {
  ArrowLeft,
  Check,
  CircleAlert,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { useMemo, useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { ErrorState } from "../components/ui/ErrorState";
import { EmptyState } from "../components/ui/EmptyState";
import { LoadingState } from "../components/ui/LoadingState";
import { ProductArtwork } from "../components/ui/ProductArtwork";
import { useDemoProducts } from "../hooks/useCatalog";
import { useSpeechSearch } from "../hooks/useSpeechSearch";
import { useCommerceStore } from "../store/commerceStore";
import type {
  CourierSpeed,
  DeliveryAddress,
  LanguageCode,
  Product,
} from "../types/catalog";
import { formatDemoPrice } from "../utils/currency";
import { getCartSubtotal } from "../utils/cart";

const courierOptions: {
  id: CourierSpeed;
  title: string;
  note: string;
  feeUsd: number;
}[] = [
  { id: "express", title: "Express", note: "Demo rate · 1 day", feeUsd: 0 },
  { id: "priority", title: "Priority", note: "Demo rate · same day", feeUsd: 12 },
  { id: "eco", title: "Eco", note: "Demo rate · 4 days", feeUsd: 0 },
];

const paymentOptions = [
  { id: "wallet", label: "Demo wallet" },
  { id: "card", label: "Card (demo)" },
  { id: "upi", label: "UPI (demo)" },
] as const;

const speechLocales: Record<LanguageCode, string> = {
  en: "en-US",
  hi: "hi-IN",
  es: "es-ES",
  fr: "fr-FR",
  ja: "ja-JP",
};

const emptyAddress: DeliveryAddress = { name: "", street: "", city: "" };

export function CartPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    data: products = [],
    isPending: isCatalogPending,
    isError: isCatalogError,
    refetch: refetchCatalog,
  } = useDemoProducts();
  const cart = useCommerceStore((state) => state.cart);
  const region = useCommerceStore((state) => state.region);
  const language = useCommerceStore((state) => state.language);
  const courierSpeed = useCommerceStore((state) => state.courierSpeed);
  const promoApplied = useCommerceStore((state) => state.promoApplied);
  const address = useCommerceStore((state) => state.deliveryAddress);
  const lastDemoCheckout = useCommerceStore((state) => state.lastDemoCheckout);
  const setQuantity = useCommerceStore((state) => state.setQuantity);
  const removeFromCart = useCommerceStore((state) => state.removeFromCart);
  const addToCart = useCommerceStore((state) => state.addToCart);
  const setCourierSpeed = useCommerceStore((state) => state.setCourierSpeed);
  const setPromoApplied = useCommerceStore((state) => state.setPromoApplied);
  const saveDeliveryAddress = useCommerceStore((state) => state.saveDeliveryAddress);
  const setLastDemoCheckout = useCommerceStore((state) => state.setLastDemoCheckout);

  const [promoInput, setPromoInput] = useState(promoApplied ? "NEXORA10" : "");
  const [promoMessage, setPromoMessage] = useState<string | null>(null);
  const [addressOpen, setAddressOpen] = useState(false);
  const [addressDraft, setAddressDraft] = useState<DeliveryAddress>(
    address ?? emptyAddress,
  );
  const [addressError, setAddressError] = useState<string | null>(null);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [paymentMethod, setPaymentMethod] =
    useState<(typeof paymentOptions)[number]["id"]>("wallet");
  const [speechMessage, setSpeechMessage] = useState<string | null>(null);

  const lines = useMemo(
    () =>
      cart.flatMap((line) => {
        const product = products.find((item) => item.id === line.productId);
        return product ? [{ product, quantity: line.quantity }] : [];
      }),
    [cart, products],
  );
  const subtotalUsd = getCartSubtotal(cart, products);
  const courierFeeUsd =
    courierOptions.find((option) => option.id === courierSpeed)?.feeUsd ?? 0;
  const discountUsd = promoApplied ? subtotalUsd * 0.1 : 0;
  const totalUsd = Math.max(0, subtotalUsd + courierFeeUsd - discountUsd);
  const receiptView = searchParams.get("view") === "receipt";
  const languageLocale = speechLocales[language] ?? "en-US";
  const speech = useSpeechSearch(languageLocale, (transcript) => {
    setAddressDraft((current) => ({ ...current, street: transcript }));
    setSpeechMessage("Voice transcript added to the address form. Review it before saving.");
  });

  function applyPromo() {
    if (promoInput.trim().toUpperCase() === "NEXORA10") {
      setPromoApplied(true);
      setPromoMessage("Demo promotion applied to this local cart only.");
      return;
    }
    setPromoApplied(false);
    setPromoMessage("That code is not available in the local demo.");
  }

  function saveAddress(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = {
      name: addressDraft.name.trim(),
      street: addressDraft.street.trim(),
      city: addressDraft.city.trim(),
    };
    if (!next.name || !next.street || !next.city) {
      setAddressError("Enter a name, street, and city to save this address locally.");
      return;
    }
    saveDeliveryAddress(next);
    setAddressError(null);
    setSpeechMessage(null);
    setAddressOpen(false);
  }

  function openAddressForm() {
    setAddressDraft(address ?? emptyAddress);
    setAddressError(null);
    setSpeechMessage(null);
    setAddressOpen(true);
  }

  function previewCheckout() {
    if (lines.length === 0) {
      setCheckoutError("Add a demo product before opening the checkout preview.");
      return;
    }
    if (!address) {
      setCheckoutError("Save a delivery address before reviewing the demo checkout.");
      openAddressForm();
      return;
    }
    setLastDemoCheckout(new Date().toISOString());
    setCheckoutError(null);
    setSearchParams({ view: "receipt" });
  }

  function addSuggested(product: Product) {
    addToCart(product.id);
  }

  const suggestions = products
    .filter((product) => !cart.some((line) => line.productId === product.id))
    .slice(0, 2);

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge tone="primary">Cart · stored in this browser</Badge>
          <h1 className="mt-3 font-display text-headline-lg-mobile text-light-on-surface dark:text-dark-on-surface sm:text-headline-lg">
            Your demo cart
          </h1>
          <p className="mt-2 text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Prices and totals are calculated from local sample fixtures. Taxes,
            inventory, shipping quotes, and payments are not connected.
          </p>
        </div>
        <Link className="inline-flex items-center gap-2 text-sm text-light-primary hover:underline dark:text-dark-primary" to="/predictions">
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          Continue exploring
        </Link>
      </header>

      {receiptView && lastDemoCheckout && (
        <section
          aria-labelledby="preview-ready-title"
          className="rounded-xl border border-success/30 bg-success/5 p-5 sm:p-7"
          role="status"
        >
          <div className="flex items-start gap-3">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-success/10 text-success">
              <Check aria-hidden="true" className="h-5 w-5" />
            </span>
            <div className="flex-1">
              <p className="font-mono text-mono-sm uppercase tracking-[0.14em] text-success">
                Local interaction complete
              </p>
              <h2 className="mt-1 font-display text-title-lg text-light-on-surface dark:text-dark-on-surface" id="preview-ready-title">
                Demo checkout preview ready
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-light-on-surface-variant dark:text-dark-on-surface-variant">
                This is not an order confirmation. No payment, stock reservation,
                shipment, or order number was created. Your cart remains saved
                so you can continue testing the interface.
              </p>
              <p className="mt-3 font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Preview total: {formatDemoPrice(totalUsd, region)} · not a payable amount
              </p>
            </div>
            <button
              aria-label="Dismiss checkout preview"
              className="rounded-full p-2 hover:bg-success/10"
              onClick={() => setSearchParams({})}
              type="button"
            >
              <X aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>
        </section>
      )}

      {isCatalogPending ? (
        <LoadingState label="Loading local demo catalog…" />
      ) : isCatalogError ? (
        <ErrorState
          message="The local demo catalog could not be loaded."
          onRetry={() => void refetchCatalog()}
        />
      ) : lines.length === 0 ? (
        <EmptyState title="Your demo cart is empty">
          <p>Add a product from the sample catalog to exercise quantity and checkout-preview interactions.</p>
          <Link className="mt-4 inline-flex" to="/predictions">
            <Button>Explore demo products</Button>
          </Link>
        </EmptyState>
      ) : (
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(320px,0.65fr)]">
          <div className="space-y-5">
            <section aria-labelledby="cart-items-heading">
              <div className="mb-3 flex items-center justify-between gap-3">
                <h2 className="font-display text-title-lg text-light-on-surface dark:text-dark-on-surface" id="cart-items-heading">
                  Items ({lines.reduce((total, line) => total + line.quantity, 0)})
                </h2>
                <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Local demo state
                </span>
              </div>
              <ul className="space-y-3">
                {lines.map(({ product, quantity }) => (
                  <li
                    className="grid grid-cols-[76px_minmax(0,1fr)] gap-3 rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-3 dark:border-dark-outline-variant dark:bg-dark-surface-container-lowest sm:grid-cols-[104px_minmax(0,1fr)_auto] sm:items-center sm:gap-4 sm:p-4"
                    key={product.id}
                  >
                    <ProductArtwork
                      className="h-20 w-20 sm:h-24 sm:w-24"
                      title={product.title}
                      visual={product.visual}
                    />
                    <div className="min-w-0">
                      <Link
                        className="line-clamp-2 font-display text-title-md text-light-on-surface hover:text-light-primary dark:text-dark-on-surface dark:hover:text-dark-primary"
                        to={`/product/${product.id}`}
                      >
                        {product.title}
                      </Link>
                      <p className="mt-1 text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {product.subtitle}
                      </p>
                      <p className="mt-2 font-mono text-mono-md font-bold tabular-nums text-light-on-surface dark:text-dark-on-surface">
                        {formatDemoPrice(product.priceUsd, region)}
                      </p>
                    </div>
                    <div className="col-span-2 flex items-center justify-between gap-3 border-t border-light-outline-variant pt-3 dark:border-dark-outline-variant sm:col-span-1 sm:flex-col sm:items-end sm:border-0 sm:pt-0">
                      <div className="inline-flex items-center rounded-full border border-light-outline-variant dark:border-dark-outline-variant">
                        <button
                          aria-label={`Decrease ${product.title} quantity`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-l-full hover:bg-light-surface-container dark:hover:bg-dark-surface-container"
                          onClick={() => setQuantity(product.id, quantity - 1)}
                          type="button"
                        >
                          <Minus aria-hidden="true" className="h-4 w-4" />
                        </button>
                        <span
                          aria-label={`${quantity} in cart`}
                          className="min-w-9 text-center font-mono text-mono-sm tabular-nums"
                        >
                          {quantity}
                        </span>
                        <button
                          aria-label={`Increase ${product.title} quantity`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-r-full hover:bg-light-surface-container dark:hover:bg-dark-surface-container"
                          onClick={() => setQuantity(product.id, quantity + 1)}
                          type="button"
                        >
                          <Plus aria-hidden="true" className="h-4 w-4" />
                        </button>
                      </div>
                      <button
                        aria-label={`Remove ${product.title} from cart`}
                        className="inline-flex min-h-9 items-center gap-1 rounded-md px-2 text-xs text-light-error hover:bg-light-error-container/40 dark:text-dark-error dark:hover:bg-dark-error-container/30"
                        onClick={() => removeFromCart(product.id)}
                        type="button"
                      >
                        <Trash2 aria-hidden="true" className="h-4 w-4" />
                        Remove
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            {suggestions.length > 0 && (
              <section aria-labelledby="bundle-heading" className="rounded-xl border border-light-outline-variant bg-light-surface-container-low p-4 dark:border-dark-outline-variant dark:bg-dark-surface-container-low sm:p-5">
                <h2 className="font-display text-title-md text-light-on-surface dark:text-dark-on-surface" id="bundle-heading">
                  Complete your bundle · demo suggestions
                </h2>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {suggestions.map((product) => (
                    <div className="flex items-center gap-3 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-3 dark:border-dark-outline-variant dark:bg-dark-surface-container-lowest" key={product.id}>
                      <ProductArtwork className="h-14 w-14 shrink-0" title={product.title} visual={product.visual} />
                      <div className="min-w-0 flex-1">
                        <p className="line-clamp-1 font-display text-sm text-light-on-surface dark:text-dark-on-surface">{product.title}</p>
                        <p className="mt-1 font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">{formatDemoPrice(product.priceUsd, region)}</p>
                      </div>
                      <Button className="min-h-9 shrink-0 px-3 text-xs" onClick={() => addSuggested(product)} variant="secondary">
                        <Plus aria-hidden="true" className="h-3.5 w-3.5" />
                        Add
                      </Button>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          <aside className="space-y-4 lg:sticky lg:top-24">
            <section className="space-y-4 rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-5 shadow-sm dark:border-dark-outline-variant dark:bg-dark-surface-container-lowest sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-display text-title-lg text-light-on-surface dark:text-dark-on-surface">
                  Express checkout preview
                </h2>
                <Badge tone="warning">No payment</Badge>
              </div>

              <section className="rounded-lg bg-light-surface-container-low p-4 dark:bg-dark-surface-container-low" aria-labelledby="delivery-heading">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="flex items-center gap-2 font-display text-title-md text-light-on-surface dark:text-dark-on-surface" id="delivery-heading">
                    <MapPin aria-hidden="true" className="h-4 w-4 text-light-primary dark:text-dark-primary" />
                    Delivery address
                  </h3>
                  <button className="text-xs font-label text-light-primary hover:underline dark:text-dark-primary" onClick={openAddressForm} type="button">
                    {address ? "Edit" : "Add"}
                  </button>
                </div>
                {address ? (
                  <address className="mt-2 not-italic text-sm leading-5 text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {address.name}<br />{address.street}<br />{address.city}
                  </address>
                ) : (
                  <p className="mt-2 text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Add an address to continue. It is stored only in this browser.
                  </p>
                )}
              </section>

              <fieldset>
                <legend className="mb-2 font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Delivery speed · sample fees only
                </legend>
                <div className="grid gap-2">
                  {courierOptions.map((option) => (
                    <label
                      className={`flex cursor-pointer items-center justify-between gap-3 rounded-md border p-3 transition-colors ${
                        courierSpeed === option.id
                          ? "border-light-primary bg-light-primary/5 dark:border-dark-primary dark:bg-dark-primary/10"
                          : "border-light-outline-variant dark:border-dark-outline-variant"
                      }`}
                      key={option.id}
                    >
                      <span>
                        <span className="block font-label text-sm text-light-on-surface dark:text-dark-on-surface">{option.title}</span>
                        <span className="mt-0.5 block text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">{option.note}</span>
                      </span>
                      <span className="flex items-center gap-2 font-mono text-mono-sm">
                        {formatDemoPrice(option.feeUsd, region)}
                        <input
                          aria-label={`Choose ${option.title} demo delivery`}
                          checked={courierSpeed === option.id}
                          className="accent-light-primary"
                          name="courier-speed"
                          onChange={() => setCourierSpeed(option.id)}
                          type="radio"
                          value={option.id}
                        />
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className="mb-2 font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Payment method preview · nothing is charged
                </legend>
                <div className="grid grid-cols-3 gap-2">
                  {paymentOptions.map((option) => (
                    <button
                      aria-pressed={paymentMethod === option.id}
                      className={`min-h-11 rounded-md border px-2 py-2 text-xs font-label transition-colors ${
                        paymentMethod === option.id
                          ? "border-light-primary bg-light-primary/10 text-light-primary dark:border-dark-primary dark:bg-dark-primary/15 dark:text-dark-primary"
                          : "border-light-outline-variant text-light-on-surface-variant dark:border-dark-outline-variant dark:text-dark-on-surface-variant"
                      }`}
                      key={option.id}
                      onClick={() => setPaymentMethod(option.id)}
                      type="button"
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className="space-y-2 border-t border-light-outline-variant pt-4 dark:border-dark-outline-variant">
                <label className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" htmlFor="promo-input">
                  Demo promotion
                </label>
                <div className="flex gap-2">
                  <input
                    autoComplete="off"
                    className="min-h-10 min-w-0 flex-1 rounded-md border border-light-outline-variant bg-light-surface-container-low px-3 font-mono text-mono-sm uppercase text-light-on-surface focus:border-light-primary focus:outline-none dark:border-dark-outline-variant dark:bg-dark-surface-container-low dark:text-dark-on-surface"
                    id="promo-input"
                    onChange={(event) => setPromoInput(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") {
                        event.preventDefault();
                        applyPromo();
                      }
                    }}
                    placeholder="NEXORA10"
                    value={promoInput}
                  />
                  <Button className="min-h-10 px-3 text-xs" onClick={applyPromo} variant="secondary">
                    Apply
                  </Button>
                </div>
                {promoMessage && (
                  <p aria-live="polite" className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant" role="status">
                    {promoMessage}
                  </p>
                )}
              </div>

              <dl className="space-y-2 border-t border-light-outline-variant pt-4 text-sm dark:border-dark-outline-variant">
                <div className="flex justify-between gap-3">
                  <dt className="text-light-on-surface-variant dark:text-dark-on-surface-variant">Subtotal · fixture prices</dt>
                  <dd className="font-mono tabular-nums">{formatDemoPrice(subtotalUsd, region)}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-light-on-surface-variant dark:text-dark-on-surface-variant">Delivery · sample fee</dt>
                  <dd className="font-mono tabular-nums">{formatDemoPrice(courierFeeUsd, region)}</dd>
                </div>
                {promoApplied && (
                  <div className="flex justify-between gap-3 text-success">
                    <dt>Demo promotion · 10%</dt>
                    <dd className="font-mono tabular-nums">−{formatDemoPrice(discountUsd, region)}</dd>
                  </div>
                )}
                <div className="flex justify-between gap-3 border-t border-light-outline-variant pt-3 font-label text-label-lg dark:border-dark-outline-variant">
                  <dt>Preview total</dt>
                  <dd className="font-mono tabular-nums">{formatDemoPrice(totalUsd, region)}</dd>
                </div>
              </dl>
              <p className="flex gap-2 text-xs leading-5 text-light-on-surface-variant dark:text-dark-on-surface-variant">
                <CircleAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
                Taxes, inventory, delivery quotes, and final payable amounts are not available in this frontend-only demo.
              </p>
              {checkoutError && (
                <p className="text-sm text-light-error dark:text-dark-error" role="alert">
                  {checkoutError}
                </p>
              )}
              <Button fullWidth onClick={previewCheckout} variant="purchase">
                <ShoppingBag aria-hidden="true" className="h-4 w-4" />
                Continue to demo preview
              </Button>
              <p className="text-center text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                No order is placed and no payment method is contacted.
              </p>
            </section>
          </aside>
        </div>
      )}

      {addressOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm"
          onClick={() => setAddressOpen(false)}
          role="presentation"
        >
          <section
            aria-labelledby="address-modal-title"
            aria-modal="true"
            className="w-full max-w-lg rounded-xl border border-light-outline-variant bg-light-surface p-5 shadow-2xl dark:border-dark-outline-variant dark:bg-dark-surface sm:p-7"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
          >
            <header className="mb-5 flex items-center justify-between gap-3">
              <div>
                <p className="font-mono text-mono-sm uppercase tracking-[0.14em] text-light-primary dark:text-dark-primary">
                  Local demo information
                </p>
                <h2 className="mt-1 font-display text-title-lg text-light-on-surface dark:text-dark-on-surface" id="address-modal-title">
                  Delivery address
                </h2>
              </div>
              <button
                aria-label="Close address form"
                className="rounded-full p-2 hover:bg-light-surface-container dark:hover:bg-dark-surface-container"
                onClick={() => setAddressOpen(false)}
                type="button"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
            </header>
            <p className="mb-4 text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              This address stays in local browser storage and is not sent to a service.
            </p>
            <button
              className="mb-4 inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-md border border-light-primary/30 bg-light-primary/5 px-3 text-sm font-label text-light-primary hover:bg-light-primary/10 dark:border-dark-primary/30 dark:bg-dark-primary/10 dark:text-dark-primary"
              onClick={speech.start}
              type="button"
            >
              <span aria-hidden="true">🎙</span>
              {speech.listening ? "Listening…" : "Speak street address"}
            </button>
            {speech.error && (
              <p className="mb-3 text-xs text-light-error dark:text-dark-error" role="alert">{speech.error}</p>
            )}
            {speechMessage && (
              <p className="mb-3 text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant" role="status">{speechMessage}</p>
            )}
            <form className="space-y-3" onSubmit={saveAddress}>
              <label className="block text-xs font-label text-light-on-surface-variant dark:text-dark-on-surface-variant" htmlFor="address-name">
                Name
                <input
                  autoComplete="name"
                  className="mt-1 min-h-11 w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3 text-sm text-light-on-surface focus:border-light-primary focus:outline-none dark:border-dark-outline-variant dark:bg-dark-surface-container-lowest dark:text-dark-on-surface"
                  id="address-name"
                  onChange={(event) => setAddressDraft({ ...addressDraft, name: event.target.value })}
                  required
                  value={addressDraft.name}
                />
              </label>
              <label className="block text-xs font-label text-light-on-surface-variant dark:text-dark-on-surface-variant" htmlFor="address-street">
                Street
                <input
                  autoComplete="street-address"
                  className="mt-1 min-h-11 w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3 text-sm text-light-on-surface focus:border-light-primary focus:outline-none dark:border-dark-outline-variant dark:bg-dark-surface-container-lowest dark:text-dark-on-surface"
                  id="address-street"
                  onChange={(event) => setAddressDraft({ ...addressDraft, street: event.target.value })}
                  required
                  value={addressDraft.street}
                />
              </label>
              <label className="block text-xs font-label text-light-on-surface-variant dark:text-dark-on-surface-variant" htmlFor="address-city">
                City
                <input
                  autoComplete="address-level2"
                  className="mt-1 min-h-11 w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3 text-sm text-light-on-surface focus:border-light-primary focus:outline-none dark:border-dark-outline-variant dark:bg-dark-surface-container-lowest dark:text-dark-on-surface"
                  id="address-city"
                  onChange={(event) => setAddressDraft({ ...addressDraft, city: event.target.value })}
                  required
                  value={addressDraft.city}
                />
              </label>
              {addressError && <p className="text-sm text-light-error dark:text-dark-error" role="alert">{addressError}</p>}
              <div className="flex justify-end gap-2 pt-2">
                <Button onClick={() => setAddressOpen(false)} variant="secondary">Cancel</Button>
                <Button type="submit">
                  <Check aria-hidden="true" className="h-4 w-4" />
                  Save locally
                </Button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}
