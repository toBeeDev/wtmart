import { apiClient } from "@/shared/lib/apiClient";
import type { AdminOrderListItem, AdminProduct, CreateProductInput } from "./types";

// ── 상품 ──
export async function fetchAdminProducts(): Promise<AdminProduct[]> {
  const { data } = await apiClient.get<{ products: AdminProduct[] }>("/admin/products");
  return data.products;
}

export async function createProduct(input: CreateProductInput): Promise<AdminProduct> {
  const { data } = await apiClient.post<{ product: AdminProduct }>("/admin/products", input);
  return data.product;
}

export async function updateProduct(
  id: number,
  patch: Partial<CreateProductInput> & {
    newVariants?: Array<{ optionName: string; sku: string; extraPrice: number; stockQty: number }>;
  },
): Promise<AdminProduct> {
  const { data } = await apiClient.patch<{ product: AdminProduct }>(`/admin/products/${id}`, patch);
  return data.product;
}

export async function updateVariant(
  id: number,
  patch: { stockQty?: number; extraPrice?: number; status?: "on_sale" | "soldout"; optionName?: string },
): Promise<void> {
  await apiClient.patch(`/admin/variants/${id}`, patch);
}

// ── 주문 ──
export async function fetchAdminOrders(status?: string): Promise<AdminOrderListItem[]> {
  const { data } = await apiClient.get<{ orders: AdminOrderListItem[] }>("/admin/orders", {
    params: status ? { status } : undefined,
  });
  return data.orders;
}

export async function fetchAdminOrder(id: number): Promise<{ order: unknown }> {
  const { data } = await apiClient.get(`/admin/orders/${id}`);
  return data;
}

export async function shipOrder(id: number, courier: string, trackingNo: string): Promise<void> {
  await apiClient.post(`/admin/orders/${id}/ship`, { courier, trackingNo });
}

export async function cancelOrder(id: number, reason: string): Promise<void> {
  await apiClient.post(`/admin/orders/${id}/cancel`, { reason });
}

export async function refundOrder(id: number, reason: string): Promise<void> {
  await apiClient.post(`/admin/orders/${id}/refund`, { reason });
}

export async function restockOrder(id: number): Promise<void> {
  await apiClient.post(`/admin/orders/${id}/restock`, {});
}
