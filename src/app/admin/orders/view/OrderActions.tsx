"use client";

import { useState } from "react";
import {
  useCancelOrder,
  useRefundOrder,
  useRestockOrder,
  useShipOrder,
} from "../../model/queries";
import type { AdminOrderListItem } from "../../model/types";

// 상태별 가능한 액션:
//  paid       → 송장입력(출고) / 출고전 취소(재고 자동복원)
//  shipped    → 출고후 환불(재고 미복원)
//  refunded   → 반품입고 확인(재고 복원, restockedAt 없을 때만)
export function OrderActions({ order }: { order: AdminOrderListItem }) {
  const ship = useShipOrder();
  const cancel = useCancelOrder();
  const refund = useRefundOrder();
  const restock = useRestockOrder();

  const [courier, setCourier] = useState("");
  const [trackingNo, setTrackingNo] = useState("");

  const busy = ship.isPending || cancel.isPending || refund.isPending || restock.isPending;

  if (order.status === "paid") {
    return (
      <div className="flex flex-wrap items-center gap-2">
        <input
          value={courier}
          onChange={(e) => setCourier(e.target.value)}
          placeholder="택배사"
          className="w-24 rounded border border-border px-2 py-1 text-sm"
        />
        <input
          value={trackingNo}
          onChange={(e) => setTrackingNo(e.target.value)}
          placeholder="송장번호"
          className="w-32 rounded border border-border px-2 py-1 text-sm"
        />
        <button
          disabled={busy || !courier || !trackingNo}
          onClick={() => ship.mutate({ id: order.id, courier, trackingNo })}
          className="rounded bg-brand px-3 py-1 text-sm font-medium text-white disabled:opacity-40"
        >
          출고
        </button>
        <button
          disabled={busy}
          onClick={() => {
            if (confirm("출고 전 취소합니다. 토스 결제취소 + 재고 자동복원됩니다.")) {
              cancel.mutate({ id: order.id, reason: "관리자 취소" });
            }
          }}
          className="rounded border border-border px-3 py-1 text-sm"
        >
          취소
        </button>
      </div>
    );
  }

  if (order.status === "shipped" || order.status === "confirmed") {
    return (
      <button
        disabled={busy}
        onClick={() => {
          if (confirm("출고 후 환불합니다. 재고는 반품입고 확인 시 복원됩니다.")) {
            refund.mutate({ id: order.id, reason: "관리자 환불" });
          }
        }}
        className="rounded border border-danger px-3 py-1 text-sm text-danger"
      >
        환불
      </button>
    );
  }

  if (order.status === "refunded") {
    if (order.restockedAt) {
      return <span className="text-xs text-muted">반품입고 완료</span>;
    }
    return (
      <button
        disabled={busy}
        onClick={() => restock.mutate({ id: order.id })}
        className="rounded bg-success px-3 py-1 text-sm font-medium text-white disabled:opacity-40"
      >
        반품입고 확인(재고복원)
      </button>
    );
  }

  return <span className="text-xs text-muted">—</span>;
}
