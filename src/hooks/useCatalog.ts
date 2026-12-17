import { useQuery } from "@tanstack/react-query";
import { getDemoProductById, getDemoProducts } from "../services/catalogService";

export function useDemoProducts() {
  return useQuery({
    queryKey: ["demo-products"],
    queryFn: getDemoProducts,
    staleTime: Infinity,
  });
}

export function useDemoProduct(productId: string | undefined) {
  return useQuery({
    queryKey: ["demo-products", productId],
    queryFn: () => getDemoProductById(productId ?? ""),
    enabled: Boolean(productId),
    staleTime: Infinity,
  });
}
