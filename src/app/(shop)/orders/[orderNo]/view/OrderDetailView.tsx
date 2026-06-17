"use client";

import Link from "next/link";
import { useSession, signIn } from "next-auth/react";
import { useOrder } from "../../model/queries";
import { StatusBadge } from "@/shared/components/StatusBadge";
import { formatKRW, formatDate } from "@/shared/lib/format";

export function OrderDetailView({ orderNo }: { orderNo: string }) {
  const { status } = useSession();
  const loggedIn = status === "authenticated";
  const { data: order, isLoading, isError, error } = useOrder(orderNo, loggedIn);

  if (status === "loading") return <div className="py-24 text-center text-muted">불러오는 중…</div>;

  if (!loggedIn) {
    return (
      <div className="py-24 text-center">
        <p className="text-muted">로그인이 필요합니다.</p>
        <button onClick={() => signIn("kakao", { callbackUrl: `/orders/${orderNo}` })} className="btn btn-kakao mt-4">
          카카오로 로그인
        </button>
      </div>
    );
  }

  if (isLoading) return <div className="py-24 text-center text-muted">불러오는 중…</div>;
  if (isError || !order)
    return <div className="py-24 text-center text-danger">{(error as Error)?.message ?? "주문을 찾을 수 없습니다."}</div>;

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-extrabold tracking-tight">주문 상세</h1>
          <p className="font-mono text-sm text-muted">{order.orderNo}</p>
        </div>
        <StatusBadge status={order.status} />
      </div>

      {order.shipment?.trackingNo && (
        <section className="card card-soft p-4 text-sm">
          <h2 className="mb-1 font-bold">배송 정보</h2>
          <p className="text-muted">
            {order.shipment.courier} · 송장 {order.shipment.trackingNo}
          </p>
        </section>
      )}

      <section className="card card-soft p-5">
        <h2 className="mb-3 font-bold">주문 상품</h2>
        <div className="space-y-2.5">
          {order.items.map((i, idx) => (
            <div key={idx} className="flex justify-between text-sm">
              <span className="text-ink-2">
                {i.productName} · {i.optionName} × {i.qty}
              </span>
              <span className="font-medium tabular">{formatKRW(i.subtotal)}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="card card-soft p-5 text-sm">
        <div className="flex justify-between">
          <span className="text-muted">상품금액</span>
          <span className="tabular">{formatKRW(order.itemsAmount)}</span>
        </div>
        <div className="mt-2 flex justify-between">
          <span className="text-muted">배송비</span>
          <span className="tabular">{order.shippingFee === 0 ? "무료" : formatKRW(order.shippingFee)}</span>
        </div>
        <div className="mt-3 flex justify-between border-t border-border pt-3 text-base font-extrabold">
          <span>총 결제금액</span>
          <span className="tabular">{formatKRW(order.totalAmount)}</span>
        </div>
      </section>

      <section className="card card-soft p-5 text-sm">
        <h2 className="mb-2 font-bold">배송지</h2>
        <p className="text-ink-2">
          {order.receiver.name} · {order.receiver.phone}
        </p>
        <p className="text-muted">
          ({order.receiver.zipcode}) {order.receiver.address1} {order.receiver.address2 ?? ""}
        </p>
        {order.receiver.deliveryMsg && <p className="mt-1 text-muted">메모: {order.receiver.deliveryMsg}</p>}
      </section>

      <p className="text-center text-xs text-muted">주문일시 {formatDate(order.createdAt)}</p>
      <div className="text-center">
        <Link href="/orders" className="text-sm font-medium text-brand">
          ← 주문 목록으로
        </Link>
      </div>
    </div>
  );
}
