// 상품 조회 axios 함수 (훅 없음). /api/* 호출.
import { apiClient } from "@/shared/lib/apiClient";
import type { ProductDetail, ProductListItem, ProductSort } from "./types";

export async function fetchProductList(params: {
  category?: string;
  sort?: ProductSort;
}): Promise<ProductListItem[]> {
  const { data } = await apiClient.get<{ products: ProductListItem[] }>("/products", { params });
  return data.products;
}

export async function fetchProduct(id: number | string): Promise<ProductDetail> {
  const { data } = await apiClient.get<ProductDetail>(`/products/${id}`);
  return data;
}
