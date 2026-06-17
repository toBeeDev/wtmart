import Link from "next/link";
import { ProductThumb } from "@/shared/components/ProductThumb";
import { formatKRW } from "@/shared/lib/format";
import type { ProductListItem } from "../model/types";

export function ProductCard({ product }: { product: ProductListItem }) {
  const discount =
    product.listPrice && product.listPrice > product.priceFrom
      ? Math.round((1 - product.priceFrom / product.listPrice) * 100)
      : 0;

  return (
    <Link href={`/products/${product.id}`} className="group block">
      {/* 이미지 (흰 배경 제품컷) */}
      <div className="relative overflow-hidden rounded-card border border-border bg-white">
        <ProductThumb
          src={product.thumbnailUrl}
          alt={product.name}
          tint={product.colors?.[0]}
          className="aspect-square w-full transition duration-300 group-hover:scale-[1.04]"
        />
        {product.soldout && (
          <div className="absolute inset-0 grid place-items-center bg-white/65 backdrop-blur-[1px]">
            <span className="rounded-full bg-ink/80 px-3 py-1 text-xs font-semibold text-white">품절</span>
          </div>
        )}
        {discount > 0 && !product.soldout && (
          <span className="absolute left-3 top-3 rounded-full bg-brand px-2.5 py-1 text-xs font-bold text-brand-ink">
            {discount}%
          </span>
        )}
        {/* 호버 액션 */}
        <div className="pointer-events-none absolute inset-x-3 bottom-3 translate-y-2 opacity-0 transition duration-200 group-hover:translate-y-0 group-hover:opacity-100">
          <span className="block rounded-full bg-ink/90 py-2.5 text-center text-sm font-semibold text-white backdrop-blur">
            상품 보기
          </span>
        </div>
      </div>

      {/* 정보 */}
      <div className="space-y-1.5 px-1 pt-3">
        <h3 className="line-clamp-2 text-[15px] font-semibold leading-snug text-ink">{product.name}</h3>

        <div className="flex flex-wrap items-baseline gap-x-2">
          {discount > 0 && <span className="text-sm font-extrabold text-danger">{discount}%</span>}
          <span className="text-[15px] font-extrabold tabular text-ink">{formatKRW(product.priceFrom)}</span>
          {product.listPrice && product.listPrice > product.priceFrom && (
            <span className="text-xs text-muted line-through tabular">{formatKRW(product.listPrice)}</span>
          )}
        </div>

        {product.colors && product.colors.length > 0 && (
          <div className="flex items-center gap-1.5 pt-0.5">
            {product.colors.map((c) => (
              <span
                key={c}
                className="h-3.5 w-3.5 rounded-full border border-black/10"
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
