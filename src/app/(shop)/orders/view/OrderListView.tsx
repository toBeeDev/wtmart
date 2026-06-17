"use client";

import Link from "next/link";
import { useSession, signIn } from "next-auth/react";
import { useMyOrders } from "../model/queries";
import { StatusBadge } from "@/shared/components/StatusBadge";
import { formatKRW, formatDate } from "@/shared/lib/format";

export function OrderListView() {
  const { status } = useSession();
  const loggedIn = status === "authenticated";
  const { data: orders, isLoading } = useMyOrders(loggedIn);

  if (status === "loading") return <div className="py-24 text-center text-muted">불러오는 중…</div>;

  if (!loggedIn) {
    return (
      <div className="py-24 text-center">
        <p className="text-muted">주문 내역을 보려면 로그인이 필요합니다.</p>
        <button onClick={() => signIn("kakao", { callbackUrl: "/orders" })} className="btn btn-kakao mt-4">
          카카오로 로그인
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-extrabold tracking-tight">주문 내역</h1>
      {isLoading && <div className="py-12 text-center text-muted">불러오는 중…</div>}
      {orders && orders.length === 0 && <p className="py-12 text-center text-muted">주문 내역이 없습니다.</p>}
      <div className="space-y-3">
        {orders?.map((o) => (
          <Link
            key={o.orderNo}
            href={`/orders/${o.orderNo}`}
            className="card card-soft flex items-center justify-between p-4 transition hover:-translate-y-0.5 hover:shadow-lift"
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm text-muted">{o.orderNo}</span>
                <StatusBadge status={o.status} />
              </div>
              <p className="mt-1 font-semibold">{o.itemSummary}</p>
              <p className="text-xs text-muted">{formatDate(o.createdAt)}</p>
            </div>
            <span className="font-extrabold tabular">{formatKRW(o.totalAmount)}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
