// 상품 TanStack Query 훅 + queryKey 팩토리
import { useQuery } from "@tanstack/react-query";
import { fetchProduct, fetchProductList } from "./api";
import type { ProductSort } from "./types";

export const productQueryKeys = {
  all: ["products"] as const,
  list: (category?: string, sort?: ProductSort) => ["products", { category, sort }] as const,
  detail: (id: number | string) => ["product", String(id)] as const,
};

export function useProducts(category?: string, sort: ProductSort = "latest") {
  return useQuery({
    queryKey: productQueryKeys.list(category, sort),
    queryFn: () => fetchProductList({ category, sort }),
  });
}

export function useProduct(id: number | string) {
  return useQuery({
    queryKey: productQueryKeys.detail(id),
    queryFn: () => fetchProduct(id),
    enabled: !!id,
  });
}
