import type { CartLine, Product } from "../types/catalog";

export function addCartLine(
  lines: CartLine[],
  productId: string,
  quantity = 1,
): CartLine[] {
  const increment = Math.max(1, Math.floor(quantity));
  const existing = lines.find((line) => line.productId === productId);

  if (!existing) {
    return [...lines, { productId, quantity: increment }];
  }

  return lines.map((line) =>
    line.productId === productId
      ? { ...line, quantity: line.quantity + increment }
      : line,
  );
}

export function setCartLineQuantity(
  lines: CartLine[],
  productId: string,
  quantity: number,
): CartLine[] {
  const safeQuantity = Math.max(1, Math.floor(quantity));
  return lines.map((line) =>
    line.productId === productId
      ? { ...line, quantity: safeQuantity }
      : line,
  );
}

export function removeCartLine(
  lines: CartLine[],
  productId: string,
): CartLine[] {
  return lines.filter((line) => line.productId !== productId);
}

export function getCartQuantity(lines: CartLine[]): number {
  return lines.reduce((total, line) => total + line.quantity, 0);
}

export function getCartSubtotal(
  lines: CartLine[],
  products: Product[],
): number {
  const priceById = new Map(products.map((product) => [product.id, product.priceUsd]));
  return lines.reduce(
    (total, line) =>
      total + (priceById.get(line.productId) ?? 0) * line.quantity,
    0,
  );
}
