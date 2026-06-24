"use client";

import { useProduct } from "../../../model/queries";
import { ProductThumb } from "@/shared/components/ProductThumb";
import { formatKRW } from "@/shared/lib/format";
import { storeBuyUrl } from "@/shared/lib/store";

export function ProductDetailView({ id }: { id: string }) {
  const { data: product, isLoading, isError } = useProduct(id);

  if (isLoading) return <div className="py-24 text-center text-muted">불러오는 중…</div>;
  if (isError || !product)
    return <div className="py-24 text-center text-danger">상품을 찾을 수 없습니다.</div>;

  const discount =
    product.listPrice && product.listPrice > product.salePrice
      ? Math.round((1 - product.salePrice / product.listPrice) * 100)
      : 0;

  // "기본" 단일 옵션은 표시하지 않음
  const optionNames = product.variants
    .map((v) => v.optionName)
    .filter((o) => o && o !== "기본");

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

        {optionNames.length > 0 && (
          <div className="space-y-2">
            <p className="text-sm font-semibold">옵션</p>
            <div className="flex flex-wrap gap-2">
              {optionNames.map((o) => (
                <span key={o} className="rounded-full border border-border px-3 py-1.5 text-sm text-ink-2">
                  {o}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* 구매 — 네이버 스토어로 이동 */}
        <div className="pt-1">
          <a
            href={storeBuyUrl(product.storeUrl)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary w-full !rounded-none !py-4 text-[15px]"
          >
            네이버 스토어에서 구매하기 <span aria-hidden>↗</span>
          </a>
          <p className="mt-2.5 text-center text-xs text-muted">
            결제·배송은 무전기마트 네이버 스마트스토어에서 진행됩니다.
          </p>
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
