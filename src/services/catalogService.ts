import { demoProducts } from "../mocks/products";
import type { Product } from "../types/catalog";

export async function getDemoProducts(): Promise<Product[]> {
  return demoProducts;
}

export async function getDemoProductById(
  productId: string,
): Promise<Product | null> {
  return demoProducts.find((product) => product.id === productId) ?? null;
}
