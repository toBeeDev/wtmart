import { useQuery } from "@tanstack/react-query";
import { fetchMyOrders, fetchOrder } from "./api";

export const orderQueryKeys = {
  mine: ["orders", "mine"] as const,
  detail: (orderNo: string) => ["orders", orderNo] as const,
};

export function useMyOrders(enabled = true) {
  return useQuery({ queryKey: orderQueryKeys.mine, queryFn: fetchMyOrders, enabled });
}

export function useOrder(orderNo: string, enabled = true) {
  return useQuery({
    queryKey: orderQueryKeys.detail(orderNo),
    queryFn: () => fetchOrder(orderNo),
    enabled: enabled && !!orderNo,
  });
}
