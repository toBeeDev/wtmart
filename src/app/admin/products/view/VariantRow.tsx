"use client";

import { useState } from "react";
import { useUpdateVariant } from "../../model/queries";
import type { AdminVariant } from "../../model/types";
import { formatKRW } from "@/shared/lib/format";

export function VariantRow({ variant }: { variant: AdminVariant }) {
  const update = useUpdateVariant();
  const [stock, setStock] = useState(variant.stockQty);
  const dirty = stock !== variant.stockQty;

  return (
    <div className="flex items-center gap-3 py-2 text-sm">
      <span className="w-40 truncate">{variant.optionName}</span>
      <span className="w-28 font-mono text-xs text-muted">{variant.sku}</span>
      <span className="w-24 tabular text-muted">+{formatKRW(variant.extraPrice)}</span>
      <label className="flex items-center gap-1">
        <span className="text-muted">재고</span>
        <input
          type="number"
          min={0}
          value={stock}
          onChange={(e) => setStock(Math.max(0, Number(e.target.value)))}
          className="w-20 rounded border border-border px-2 py-1 tabular"
        />
      </label>
      <span
        className={`rounded px-2 py-0.5 text-xs ${
          variant.status === "soldout" ? "bg-rose-100 text-rose-700" : "bg-emerald-100 text-emerald-700"
        }`}
      >
        {variant.status === "soldout" ? "품절" : "판매중"}
      </span>
      <button
        disabled={!dirty || update.isPending}
        onClick={() =>
          update.mutate({
            id: variant.id,
            // 재고 조정과 함께 상태 자동 동기화(0이면 품절)
            patch: { stockQty: stock, status: stock > 0 ? "on_sale" : "soldout" },
          })
        }
        className="ml-auto rounded bg-brand px-3 py-1 text-xs font-medium text-white disabled:opacity-30"
      >
        {update.isPending ? "저장중" : "재고저장"}
      </button>
    </div>
  );
}
