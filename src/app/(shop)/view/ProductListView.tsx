"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useProducts } from "../model/queries";
import { type ProductSort } from "../model/types";
import { ProductCard } from "./ProductCard";
import { SectionHeader } from "@/shared/components/SectionHeader";

const SORTS: { value: ProductSort; label: string }[] = [
  { value: "latest", label: "최신순" },
  { value: "price_asc", label: "낮은가격순" },
  { value: "price_desc", label: "높은가격순" },
];

// 픽토그램 카테고리. emoji는 임시 플레이스홀더 — 이미지 받으면 image 필드 추가 후
// 아래 렌더에서 <Image>로 교체하면 됨(예: public/category/생활용.png).
const TABS: { label: string; category?: string; emoji: string }[] = [
  { label: "베스트셀러", category: undefined, emoji: "🔥" },
  { label: "생활용", category: "생활용", emoji: "📻" },
  { label: "업무용", category: "업무용", emoji: "🛠️" },
  { label: "LTE", category: "LTE", emoji: "📡" },
  { label: "악세서리", category: "악세서리", emoji: "🎧" },
];

export function ProductListView() {
  const router = useRouter();
  const params = useSearchParams();
  const category = params.get("category") ?? undefined;
  const sort = (params.get("sort") as ProductSort) ?? "latest";
  const q = (params.get("q") ?? "").trim();

  const { data: allProducts, isLoading, isError } = useProducts(category, sort);
  // 검색어는 클라이언트에서 상품명 기준으로 필터
  const products = q
    ? allProducts?.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()))
    : allProducts;

  function setParam(key: string, value?: string) {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    router.push(`/?${next.toString()}`);
  }

  return (
    <div id="products" className="scroll-mt-20 space-y-6">
      {q ? (
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight">{`'${q}' 검색결과`}</h2>
          <p className="mt-1 text-sm text-muted">상품명으로 검색했어요.</p>
        </div>
      ) : (
        <>
        <SectionHeader title="이달의 추천 무전기" subtitle="베스트셀러부터 신상품까지 한눈에" />
        {/* 픽토그램 카테고리 (원형) */}
        <div className="flex items-center justify-between gap-4">
          <nav className="flex gap-4 overflow-x-auto py-1 sm:gap-6">
            {TABS.map((t) => {
              const active = category === t.category;
              return (
                <button
                  key={t.label}
                  onClick={() => setParam("category", t.category)}
                  className="group flex shrink-0 flex-col items-center gap-1.5"
                  aria-pressed={active}
                >
                  {/* 이미지 받으면 이 span 내부를 <Image src=...>로 교체 */}
                  <span
                    className={`grid h-12 w-12 place-items-center rounded-full text-xl transition ${
                      active
                        ? "bg-brand-soft ring-2 ring-brand"
                        : "bg-bg group-hover:bg-black/5"
                    }`}
                  >
                    {t.emoji}
                  </span>
                  <span className={`text-xs font-semibold ${active ? "text-brand" : "text-ink-2"}`}>
                    {t.label}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* 정렬 드롭다운 (커스텀 화살표) */}
          <div className="relative shrink-0">
            <select
              value={sort}
              onChange={(e) => setParam("sort", e.target.value)}
              className="appearance-none rounded-full border border-border bg-surface py-2 pl-4 pr-9 text-sm font-medium text-ink focus:outline-none focus:ring-2 focus:ring-brand/30"
            >
              {SORTS.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
            <svg
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </div>
        </div>
        </>
      )}

      {isLoading && <GridSkeleton />}
      {isError && <p className="py-16 text-center text-danger">상품을 불러오지 못했습니다.</p>}
      {products && products.length === 0 && (
        <p className="py-16 text-center text-muted">
          {q ? `'${q}'에 해당하는 상품이 없어요.` : "등록된 상품이 없습니다."}
        </p>
      )}
      {products && products.length > 0 && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {products.map((p, i) => (
            <div key={p.id} className="rise" style={{ animationDelay: `${Math.min(i, 8) * 45}ms` }}>
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function GridSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="aspect-[3/4] animate-pulse rounded-card bg-black/5" />
      ))}
    </div>
  );
}
