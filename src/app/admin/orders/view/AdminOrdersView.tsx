"use client";

import { useState } from "react";
import { useAdminOrders } from "../../model/queries";
import { OrderActions } from "./OrderActions";
import { StatusBadge } from "@/shared/components/StatusBadge";
import { formatKRW, formatDate } from "@/shared/lib/format";

const FILTERS = [
  { value: undefined, label: "전체" },
  { value: "paid", label: "결제완료" },
  { value: "shipped", label: "배송중" },
  { value: "confirmed", label: "구매확정" },
  { value: "cancelled", label: "취소" },
  { value: "refunded", label: "환불" },
] as const;

export function AdminOrdersView() {
  const [status, setStatus] = useState<string | undefined>(undefined);
  const { data: orders, isLoading } = useAdminOrders(status);

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">주문 관리</h1>

      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.label}
            onClick={() => setStatus(f.value)}
            className={`rounded-full px-3 py-1 text-sm ${
              status === f.value ? "bg-ink text-white" : "border border-border bg-surface"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {isLoading && <p className="text-muted">불러오는 중…</p>}

      <div className="space-y-3">
        {orders?.length === 0 && <p className="py-8 text-center text-muted">주문이 없습니다.</p>}
        {orders?.map((o) => (
          <div
            key={o.id}
            className="space-y-2 rounded-card border border-border bg-surface p-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm">{o.orderNo}</span>
                <StatusBadge status={o.status} />
                {o.trackingNo && <span className="text-xs text-muted">송장 {o.trackingNo}</span>}
              </div>
              <span className="font-bold tabular">{formatKRW(o.totalAmount)}</span>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted">
              <span>
                {o.receiverName} · 상품 {o.itemCount}건 · {formatDate(o.createdAt)}
              </span>
            </div>
            <div className="border-t border-border pt-2">
              <OrderActions order={o} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
