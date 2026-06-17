"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useConfirmPayment } from "../../model/queries";
import { useCartStore } from "@/shared/stores/cartStore";

type Phase = "confirming" | "done" | "error";

export function PaymentSuccessView() {
  const params = useSearchParams();
  const confirm = useConfirmPayment();
  const clearCart = useCartStore((s) => s.clear);

  const [phase, setPhase] = useState<Phase>("confirming");
  const [orderNo, setOrderNo] = useState<string>("");
  const [message, setMessage] = useState("");
  const ran = useRef(false); // StrictMode 중복 실행 방지 (결제 mutation은 멱등이지만 안전하게)

  useEffect(() => {
    if (ran.current) return;
    ran.current = true;

    const paymentKey = params.get("paymentKey");
    const orderId = params.get("orderId");
    const amount = Number(params.get("amount"));

    if (!paymentKey || !orderId || !amount) {
      setPhase("error");
      setMessage("결제 정보가 올바르지 않습니다.");
      return;
    }

    confirm
      .mutateAsync({ paymentKey, orderId, amount })
      .then((res) => {
        setOrderNo(res.orderNo);
        clearCart();
        setPhase("done");
      })
      .catch((e: Error) => {
        setMessage(e.message);
        setPhase("error");
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (phase === "confirming")
    return (
      <div className="py-28 text-center">
        <div className="mx-auto h-9 w-9 animate-spin rounded-full border-2 border-border border-t-brand" />
        <p className="mt-4 text-muted">결제를 확인하고 있습니다…</p>
      </div>
    );

  if (phase === "error")
    return (
      <div className="py-24 text-center">
        <p className="text-3xl">⚠️</p>
        <p className="mt-3 font-bold">결제 확정에 실패했습니다</p>
        <p className="mt-1 text-sm text-muted">{message}</p>
        <Link href="/cart" className="btn btn-outline mt-5">
          장바구니로
        </Link>
      </div>
    );

  return (
    <div className="rise py-24 text-center">
      <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand-soft text-3xl">🎉</div>
      <p className="mt-4 text-xl font-extrabold tracking-tight">결제가 완료되었습니다</p>
      <p className="mt-1 font-mono text-sm text-muted">주문번호 {orderNo}</p>
      <div className="mt-7 flex justify-center gap-3">
        <Link href={`/orders/${orderNo}`} className="btn btn-primary">
          주문 상세 보기
        </Link>
        <Link href="/" className="btn btn-outline">
          쇼핑 계속하기
        </Link>
      </div>
    </div>
  );
}
