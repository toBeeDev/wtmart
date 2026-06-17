"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { loadTossPayments, ANONYMOUS } from "@tosspayments/tosspayments-sdk";
import { useCartStore, cartItemsAmount } from "@/shared/stores/cartStore";
import { calcShippingFee } from "@/shared/lib/shipping";
import { useCreateOrder } from "../model/queries";
import type { ShippingForm } from "../model/types";

const EMPTY_FORM: ShippingForm = {
  receiverName: "",
  receiverPhone: "",
  zipcode: "",
  address1: "",
  address2: "",
  deliveryMsg: "",
};

export function useCheckoutViewModel() {
  const { data: session, status } = useSession();
  const hasHydrated = useCartStore((s) => s._hasHydrated);
  const items = useCartStore((s) => s.items);

  const [form, setForm] = useState<ShippingForm>(EMPTY_FORM);
  const [error, setError] = useState<string | null>(null);
  const [paying, setPaying] = useState(false);

  const createOrder = useCreateOrder();

  // derived
  const itemsAmount = cartItemsAmount(items);
  const shippingFee = calcShippingFee(itemsAmount);
  const total = itemsAmount + shippingFee;
  const isLoggedIn = status === "authenticated" && session?.user?.role === "customer";

  const requiredFilled =
    form.receiverName.trim() &&
    form.receiverPhone.trim() &&
    form.zipcode.trim() &&
    form.address1.trim();

  const canSubmit = isLoggedIn && items.length > 0 && !!requiredFilled && !paying;

  function updateField(key: keyof ShippingForm, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function submit() {
    if (!canSubmit) return;
    setError(null);
    setPaying(true);
    try {
      // 1) 주문 생성(pending) — total은 서버가 재계산해 응답
      const { orderNo, totalAmount } = await createOrder.mutateAsync({
        items: items.map((i) => ({ variantId: i.variantId, qty: i.qty })),
        receiverName: form.receiverName,
        receiverPhone: form.receiverPhone,
        zipcode: form.zipcode,
        address1: form.address1,
        address2: form.address2 || undefined,
        deliveryMsg: form.deliveryMsg || undefined,
      });

      // 2) 토스 결제창 — amount는 서버가 계산한 totalAmount 사용 (클라 합계 신뢰 금지)
      const clientKey = process.env.NEXT_PUBLIC_TOSS_CLIENT_KEY;
      if (!clientKey) throw new Error("결제 설정 오류: 클라이언트 키가 없습니다.");

      const tossPayments = await loadTossPayments(clientKey);
      const customerKey = session?.user?.id ? `cust_${session.user.id}` : ANONYMOUS;
      const payment = tossPayments.payment({ customerKey });

      const orderName =
        items.length === 1 ? items[0].productName : `${items[0].productName} 외 ${items.length - 1}건`;
      const origin = window.location.origin;

      // requestPayment는 성공 시 successUrl로 리다이렉트(이후 코드 실행 안 됨)
      await payment.requestPayment({
        method: "CARD",
        amount: { currency: "KRW", value: totalAmount },
        orderId: orderNo,
        orderName,
        successUrl: `${origin}/checkout/success`,
        failUrl: `${origin}/checkout/fail`,
        customerName: form.receiverName,
      });
    } catch (e) {
      // 사용자가 결제창을 닫거나 실패한 경우
      setError(e instanceof Error ? e.message : "결제를 시작하지 못했습니다.");
      setPaying(false);
    }
  }

  return {
    status,
    hasHydrated,
    isLoggedIn,
    items,
    form,
    updateField,
    itemsAmount,
    shippingFee,
    total,
    canSubmit,
    paying,
    error,
    submit,
  };
}
