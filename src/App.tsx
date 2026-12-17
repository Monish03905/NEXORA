import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AppLayout } from "./layouts/AppLayout";
import { LoadingState } from "./components/ui/LoadingState";

const CartPage = lazy(() =>
  import("./pages/CartPage").then(({ CartPage }) => ({ default: CartPage })),
);
const PredictionsPage = lazy(() =>
  import("./pages/PredictionsPage").then(({ PredictionsPage }) => ({
    default: PredictionsPage,
  })),
);
const ProductDetailPage = lazy(() =>
  import("./pages/ProductDetailPage").then(({ ProductDetailPage }) => ({
    default: ProductDetailPage,
  })),
);
const VoiceSearchPage = lazy(() =>
  import("./pages/VoiceSearchPage").then(({ VoiceSearchPage }) => ({
    default: VoiceSearchPage,
  })),
);

function NotFoundPage() {
  return (
    <section className="mx-auto max-w-2xl rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-8 text-center dark:border-dark-outline-variant dark:bg-dark-surface-container-lowest">
      <p className="font-mono text-mono-sm uppercase tracking-[0.16em] text-light-primary dark:text-dark-primary">
        404 · NEXORA
      </p>
      <h1 className="mt-3 font-display text-headline-md text-light-on-surface dark:text-dark-on-surface">
        This experience is not available
      </h1>
      <p className="mt-2 text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
        The requested page is not part of the current application routes.
      </p>
      <a
        className="mt-5 inline-flex min-h-11 items-center rounded-md bg-light-primary px-4 font-label text-label-lg text-white hover:bg-light-primary-container dark:bg-dark-primary dark:text-dark-on-primary"
        href="/"
      >
        Return to Voice Search
      </a>
    </section>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route
            element={
              <Suspense fallback={<LoadingState />}>
                <VoiceSearchPage />
              </Suspense>
            }
            index
          />
          <Route
            element={
              <Suspense fallback={<LoadingState />}>
                <PredictionsPage />
              </Suspense>
            }
            path="predictions"
          />
          <Route
            element={
              <Suspense fallback={<LoadingState />}>
                <ProductDetailPage />
              </Suspense>
            }
            path="product/:productId"
          />
          <Route
            element={
              <Suspense fallback={<LoadingState />}>
                <CartPage />
              </Suspense>
            }
            path="cart"
          />
          <Route element={<NotFoundPage />} path="*" />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
