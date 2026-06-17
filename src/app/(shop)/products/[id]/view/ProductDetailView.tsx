"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useProduct } from "../../../model/queries";
import { useCartStore } from "@/shared/stores/cartStore";
import { ProductThumb } from "@/shared/components/ProductThumb";
import { formatKRW } from "@/shared/lib/format";

export function ProductDetailView({ id }: { id: string }) {
  const router = useRouter();
  const { data: product, isLoading, isError } = useProduct(id);
  const addItem = useCartStore((s) => s.addItem);

  const [variantId, setVariantId] = useState<number | null>(null);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (isLoading) return <div className="py-24 text-center text-muted">불러오는 중…</div>;
  if (isError || !product)
    return <div className="py-24 text-center text-danger">상품을 찾을 수 없습니다.</div>;

  const selected = product.variants.find((v) => v.id === variantId) ?? null;
  const allSoldout = product.variants.every((v) => v.soldout);
  const discount =
    product.listPrice && product.listPrice > product.salePrice
      ? Math.round((1 - product.salePrice / product.listPrice) * 100)
      : 0;

  function handleAdd(goCheckout: boolean) {
    if (!selected || !product) return;
    addItem(
      {
        variantId: selected.id,
        productId: product.id,
        productName: product.name,
        optionName: selected.optionName,
        unitPrice: selected.price,
        thumbnailUrl: product.thumbnailUrl,
      },
      qty,
    );
    if (goCheckout) router.push("/cart");
    else {
      setAdded(true);
      setTimeout(() => setAdded(false), 1500);
    }
  }

  return (
    <div className="grid gap-8 md:grid-cols-2 md:gap-10">
      <ProductThumb
        src={product.thumbnailUrl}
        alt={product.name}
        className="aspect-square w-full rounded-card border border-border card-soft"
      />

      <div className="space-y-6">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wide text-brand">{product.category}</span>
          <h1 className="mt-1.5 text-2xl font-extrabold tracking-tight">{product.name}</h1>
          {product.summary && <p className="mt-2 text-muted">{product.summary}</p>}
        </div>

        <div className="flex items-baseline gap-2.5">
          {discount > 0 && <span className="text-xl font-extrabold text-danger">{discount}%</span>}
          <span className="text-[1.7rem] font-extrabold tabular tracking-tight">{formatKRW(product.salePrice)}</span>
          {product.listPrice && product.listPrice > product.salePrice && (
            <span className="text-muted line-through tabular">{formatKRW(product.listPrice)}</span>
          )}
        </div>

        <div className="space-y-2.5">
          <label className="text-sm font-semibold">옵션 선택</label>
          <select
            value={variantId ?? ""}
            onChange={(e) => setVariantId(Number(e.target.value) || null)}
            className="input"
            disabled={allSoldout}
          >
            <option value="">{allSoldout ? "품절" : "옵션을 선택하세요"}</option>
            {product.variants.map((v) => (
              <option key={v.id} value={v.id} disabled={v.soldout}>
                {v.optionName} · {formatKRW(v.price)}
                {v.soldout ? " (품절)" : ""}
              </option>
            ))}
          </select>
        </div>

        {selected && (
          <div className="flex items-center justify-between rounded-card bg-bg p-3.5">
            <span className="text-sm font-medium text-muted">수량</span>
            <div className="flex items-center gap-3">
              <div className="flex items-center rounded-full border border-border bg-surface">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-3.5 py-1.5 text-lg text-muted hover:text-ink">
                  −
                </button>
                <span className="w-9 text-center font-semibold tabular">{qty}</span>
                <button onClick={() => setQty((q) => q + 1)} className="px-3.5 py-1.5 text-lg text-muted hover:text-ink">
                  +
                </button>
              </div>
              <span className="w-24 text-right font-extrabold tabular">{formatKRW(selected.price * qty)}</span>
            </div>
          </div>
        )}

        <div className="flex gap-3 pt-1">
          <button onClick={() => handleAdd(false)} disabled={!selected} className="btn btn-outline flex-1">
            {added ? "담겼습니다 ✓" : "장바구니"}
          </button>
          <button onClick={() => handleAdd(true)} disabled={!selected} className="btn btn-primary flex-1">
            바로 구매
          </button>
        </div>

        {product.description && (
          <div className="border-t border-border pt-6">
            <h2 className="mb-2 font-bold">상세 정보</h2>
            <p className="whitespace-pre-wrap leading-relaxed text-muted">{product.description}</p>
          </div>
        )}
      </div>
    </div>
  );
}
