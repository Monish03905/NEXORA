import type { Product, ProductCategory } from "../types/catalog";

export type ProductSort = "recommended" | "price-low" | "price-high";

export interface ProductFilters {
  query: string;
  category: ProductCategory | "all";
  maxPrice: number | null;
  sort: ProductSort;
}

const ignoredQueryTerms = new Set([
  "a",
  "an",
  "and",
  "for",
  "in",
  "of",
  "the",
  "to",
  "under",
  "with",
]);

export function filterProducts(
  products: Product[],
  filters: ProductFilters,
): Product[] {
  const query = filters.query.trim().toLocaleLowerCase();
  const queryTerms = (query.match(/[a-z0-9]+(?:[-'][a-z0-9]+)*/g) ?? [])
    .filter((term) => !ignoredQueryTerms.has(term) && !/^\d+$/.test(term));
  const visible = products.filter((product) => {
    const searchableText = [
      product.title,
      product.subtitle,
      product.category,
      ...product.tags,
    ]
      .join(" ")
      .toLocaleLowerCase();
    const matchesQuery =
      !query ||
      searchableText.includes(query) ||
      queryTerms.some((term) => searchableText.includes(term));
    const matchesCategory =
      filters.category === "all" || product.category === filters.category;
    const matchesPrice =
      filters.maxPrice === null || product.priceUsd <= filters.maxPrice;
    return matchesQuery && matchesCategory && matchesPrice;
  });

  if (filters.sort === "price-low") {
    return visible.sort((a, b) => a.priceUsd - b.priceUsd);
  }
  if (filters.sort === "price-high") {
    return visible.sort((a, b) => b.priceUsd - a.priceUsd);
  }
  return visible;
}
