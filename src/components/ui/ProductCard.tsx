import { Heart, MoveUpRight, ShoppingBag } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import type { Product } from "../../types/catalog";
import { formatDemoPrice } from "../../utils/currency";
import { useCommerceStore } from "../../store/commerceStore";
import { Badge } from "./Badge";
import { Button } from "./Button";
import { ProductArtwork } from "./ProductArtwork";

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onBuyNow?: (product: Product) => void;
}

export function ProductCard({
  product,
  onAddToCart,
  onBuyNow,
}: ProductCardProps) {
  const reducedMotion = useReducedMotion();
  const region = useCommerceStore((state) => state.region);
  const wishlist = useCommerceStore((state) => state.wishlist);
  const toggleWishlist = useCommerceStore((state) => state.toggleWishlist);
  const isSaved = wishlist.includes(product.id);

  return (
    <motion.article
      animate={{ opacity: 1, y: 0 }}
      className="group flex h-full flex-col overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md shadow-[0_18px_40px_-24px_rgba(26,27,35,0.22)] transition duration-surface-enter hover:-translate-y-1 hover:border-light-primary/40 dark:border-dark-outline-variant dark:bg-dark-surface-container-lowest dark:hover:border-dark-primary/40"
      initial={reducedMotion ? false : { opacity: 0, y: 8 }}
      key={product.id}
      transition={{ duration: 0.2 }}
    >
      <div className="relative">
        <Link
          aria-label={`View ${product.title}`}
          className="block"
          to={`/product/${product.id}`}
        >
          <ProductArtwork
            className="h-48 w-full transition-transform duration-surface-enter group-hover:scale-[1.02]"
            title={product.title}
            visual={product.visual}
          />
        </Link>
        <button
          aria-label={`${isSaved ? "Remove" : "Add"} ${product.title} ${isSaved ? "from" : "to"} wishlist`}
          aria-pressed={isSaved}
          className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-light-outline-variant bg-light-surface-container-lowest/90 text-light-on-surface shadow-sm backdrop-blur-md transition-colors hover:text-light-tertiary dark:border-dark-outline-variant dark:bg-dark-surface-container-lowest/90 dark:text-dark-on-surface dark:hover:text-dark-tertiary"
          onClick={() => toggleWishlist(product.id)}
          type="button"
        >
          <Heart aria-hidden="true" className="h-5 w-5" fill={isSaved ? "currentColor" : "none"} />
        </button>
        <Badge tone="primary">{product.category}</Badge>
      </div>

      <div className="flex flex-1 flex-col pt-4">
        <Link
          className="font-display text-title-md text-light-on-surface hover:text-light-primary dark:text-dark-on-surface dark:hover:text-dark-primary"
          to={`/product/${product.id}`}
        >
          {product.title}
        </Link>
        <p className="mt-1 text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {product.subtitle}
        </p>
        <p className="mt-4 font-mono text-mono-md font-bold tabular-nums text-light-on-surface dark:text-dark-on-surface">
          {formatDemoPrice(product.priceUsd, region)}
        </p>
        <p className="mt-1 text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Demo fixture price · not a current offer
        </p>
        <div className="mt-auto flex flex-wrap gap-2 pt-4">
          <Button
            className="min-h-10 flex-1 px-3 text-xs"
            onClick={() => onAddToCart(product)}
            variant="secondary"
          >
            <ShoppingBag aria-hidden="true" className="h-4 w-4" />
            Add to Cart
          </Button>
          {onBuyNow ? (
            <Button
              aria-label={`Open ${product.title} checkout preview`}
              className="min-h-10 px-3 text-xs"
              onClick={() => onBuyNow(product)}
              variant="purchase"
            >
              Buy Now
              <MoveUpRight aria-hidden="true" className="h-4 w-4" />
            </Button>
          ) : (
            <Link
              aria-label={`Inspect ${product.title} in the 3D demo`}
              className="inline-flex min-h-10 items-center justify-center rounded-md border border-light-outline-variant px-3 text-xs font-label text-light-on-surface hover:border-light-primary dark:border-dark-outline-variant dark:text-dark-on-surface dark:hover:border-dark-primary"
              to={`/product/${product.id}`}
            >
              3D View
            </Link>
          )}
        </div>
      </div>
    </motion.article>
  );
}
