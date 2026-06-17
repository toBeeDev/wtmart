import { useMutation } from "@tanstack/react-query";
import { confirmPayment, createOrder } from "./api";

// ★ 결제 관련 mutation은 retry 끔 (중복결제/중복주문 방지)
export function useCreateOrder() {
  return useMutation({ mutationFn: createOrder, retry: false });
}

export function useConfirmPayment() {
  return useMutation({ mutationFn: confirmPayment, retry: false });
}
