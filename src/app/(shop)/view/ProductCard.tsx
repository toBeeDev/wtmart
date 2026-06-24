import Link from "next/link";
import { ProductThumb } from "@/shared/components/ProductThumb";
import { formatKRW } from "@/shared/lib/format";
import { storeBuyUrl } from "@/shared/lib/store";
import type { ProductListItem } from "../model/types";

export function ProductCard({ product }: { product: ProductListItem }) {
  const discount =
    product.listPrice && product.listPrice > product.priceFrom
      ? Math.round((1 - product.priceFrom / product.listPrice) * 100)
      : 0;
  const href = `/products/${product.id}`;

  return (
    <div className="card flex h-full flex-col overflow-hidden transition hover:border-ink/25 hover:shadow-soft">
      {/* 이미지 */}
      <Link href={href} className="group relative block bg-bg">
        <ProductThumb
          src={product.thumbnailUrl}
          alt={product.name}
          tint={product.colors?.[0]}
          className="aspect-square w-full transition duration-500 group-hover:scale-[1.03]"
        />
        {/* 카테고리 태그 */}
        <span className="absolute right-2.5 top-2.5 rounded-full border border-border bg-surface/90 px-2.5 py-1 text-[11px] font-medium text-ink-2 backdrop-blur">
          {product.category}
        </span>
        {discount > 0 && !product.soldout && (
          <span className="absolute left-2.5 top-2.5 bg-ink px-2 py-1 text-[11px] font-medium tabular text-surface">
            {discount}%
          </span>
        )}
        {product.soldout && (
          <div className="absolute inset-0 grid place-items-center bg-surface/65 backdrop-blur-[1px]">
            <span className="eyebrow text-ink/80">품절</span>
          </div>
        )}
      </Link>

      {/* 정보 */}
      <div className="flex flex-1 flex-col gap-2.5 p-3.5">
        <div className="flex items-start justify-between gap-2">
          <Link href={href} className="min-w-0">
            <h3 className="line-clamp-2 min-h-[2.5rem] text-sm font-medium leading-snug text-ink hover:text-brand-strong">
              {product.name}
            </h3>
          </Link>
        </div>

        <div className="flex items-baseline gap-1.5">
          {discount > 0 && <span className="text-sm font-semibold text-danger">{discount}%</span>}
          <span className="text-[15px] font-semibold tabular text-ink">{formatKRW(product.priceFrom)}</span>
          {product.listPrice && product.listPrice > product.priceFrom && (
            <span className="text-xs text-muted line-through tabular">{formatKRW(product.listPrice)}</span>
          )}
        </div>

        {/* 색상 옵션 */}
        {product.colors && product.colors.length > 0 ? (
          <div className="flex items-center gap-1.5">
            {product.colors.slice(0, 5).map((c) => (
              <span key={c} className="h-3 w-3 rounded-full border border-black/10" style={{ backgroundColor: c }} />
            ))}
          </div>
        ) : (
          product.summary && <p className="line-clamp-1 text-xs text-muted">{product.summary}</p>
        )}

        {/* 액션 — 네이버 스토어로 이동 */}
        <div className="mt-auto pt-1">
          <a
            href={storeBuyUrl(product.storeUrl)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary w-full !px-2 !py-2.5 text-[13px]"
          >
            스토어에서 구매 <span aria-hidden>↗</span>
          </a>
        </div>
      </div>
    </div>
  );
}
