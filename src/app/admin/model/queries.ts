import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import * as api from "./api";

export const adminKeys = {
  products: ["admin", "products"] as const,
  orders: (status?: string) => ["admin", "orders", status ?? "all"] as const,
};

// ── 상품 ──
export function useAdminProducts() {
  return useQuery({ queryKey: adminKeys.products, queryFn: api.fetchAdminProducts });
}

export function useCreateProduct() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: api.createProduct,
    onSuccess: () => qc.invalidateQueries({ queryKey: adminKeys.products }),
  });
}

export function useUpdateVariant() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, patch }: { id: number; patch: Parameters<typeof api.updateVariant>[1] }) =>
      api.updateVariant(id, patch),
    onSuccess: () => qc.invalidateQueries({ queryKey: adminKeys.products }),
  });
}

export function useUpdateProduct() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, patch }: { id: number; patch: Parameters<typeof api.updateProduct>[1] }) =>
      api.updateProduct(id, patch),
    onSuccess: () => qc.invalidateQueries({ queryKey: adminKeys.products }),
  });
}

// ── 주문 ──
export function useAdminOrders(status?: string) {
  return useQuery({ queryKey: adminKeys.orders(status), queryFn: () => api.fetchAdminOrders(status) });
}

// 주문 액션 공통 — 성공 시 주문 목록 전체 무효화
function useOrderAction<T>(fn: (vars: T) => Promise<void>) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: fn,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin", "orders"] }),
  });
}

export function useShipOrder() {
  return useOrderAction(({ id, courier, trackingNo }: { id: number; courier: string; trackingNo: string }) =>
    api.shipOrder(id, courier, trackingNo),
  );
}
export function useCancelOrder() {
  return useOrderAction(({ id, reason }: { id: number; reason: string }) => api.cancelOrder(id, reason));
}
export function useRefundOrder() {
  return useOrderAction(({ id, reason }: { id: number; reason: string }) => api.refundOrder(id, reason));
}
export function useRestockOrder() {
  return useOrderAction(({ id }: { id: number }) => api.restockOrder(id));
}
