import { apiClient } from "@/shared/lib/apiClient";
import type { OrderDetail, OrderListItem } from "./types";

export async function fetchMyOrders(): Promise<OrderListItem[]> {
  const { data } = await apiClient.get<{ orders: OrderListItem[] }>("/orders");
  return data.orders;
}

export async function fetchOrder(orderNo: string): Promise<OrderDetail> {
  const { data } = await apiClient.get<OrderDetail>(`/orders/${orderNo}`);
  return data;
}
