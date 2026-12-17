import {
  Armchair,
  Footprints,
  Headphones,
  LampDesk,
  Speaker,
  Watch,
} from "lucide-react";
import type { ProductVisual } from "../../types/catalog";

const visuals = {
  headphones: Headphones,
  earbuds: Headphones,
  speaker: Speaker,
  watch: Watch,
  shoe: Footprints,
  lamp: LampDesk,
  chair: Armchair,
} satisfies Record<ProductVisual, typeof Headphones>;

interface ProductArtworkProps {
  visual: ProductVisual;
  title: string;
  className?: string;
}

export function ProductArtwork({
  visual,
  title,
  className = "",
}: ProductArtworkProps) {
  const Icon = visuals[visual];
  return (
    <div
      aria-label={`Illustrative ${visual} icon for ${title}; not a product photograph`}
      className={`product-art relative flex items-center justify-center overflow-hidden rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container-low ${className}`}
      role="img"
    >
      <span className="absolute inset-0 bg-[url('/src/assets/product-orbit.svg')] bg-cover bg-center opacity-50" />
      <span className="absolute h-28 w-28 rounded-full bg-white/70 blur-2xl dark:bg-dark-surface-container-high/80" />
      <Icon
        aria-hidden="true"
        className="relative z-10 h-16 w-16 text-light-primary drop-shadow-[0_12px_18px_rgba(0,55,176,0.2)] dark:text-dark-primary sm:h-20 sm:w-20"
        strokeWidth={1.3}
      />
      <span className="sr-only">Illustrative icon, not a product photo.</span>
    </div>
  );
}
