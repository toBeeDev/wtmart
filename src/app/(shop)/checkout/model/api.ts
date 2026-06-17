import { apiClient } from "@/shared/lib/apiClient";
import type { ConfirmPaymentRequest, CreateOrderRequest, CreateOrderResponse } from "./types";

export async function createOrder(req: CreateOrderRequest): Promise<CreateOrderResponse> {
  const { data } = await apiClient.post<CreateOrderResponse>("/orders", req);
  return data;
}

export async function confirmPayment(req: ConfirmPaymentRequest): Promise<{ orderNo: string; status: string }> {
  const { data } = await apiClient.post<{ orderNo: string; status: string }>("/payments/confirm", req);
  return data;
}
