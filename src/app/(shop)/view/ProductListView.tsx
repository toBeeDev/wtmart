"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useProducts } from "../model/queries";
import { CATEGORIES, type ProductSort, type ProductListItem } from "../model/types";
import { ProductCard } from "./ProductCard";

const SORTS: { value: ProductSort; label: string }[] = [
  { value: "latest", label: "신상품순" },
  { value: "price_asc", label: "낮은가격순" },
  { value: "price_desc", label: "높은가격순" },
];

const PAGE_SIZE = 9;

function isDiscounted(p: ProductListItem) {
  return p.listPrice != null && p.listPrice > p.priceFrom;
}

export function ProductListView() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const category = params.get("category") ?? undefined;
  const sort = (params.get("sort") as ProductSort) ?? "latest";
  const deal = params.get("deal") === "1";
  const q = (params.get("q") ?? "").trim();
  const page = Math.max(1, Number(params.get("page")) || 1);

  // 전체 상품을 한 번에 받아 클라이언트에서 필터/페이지 → 제자리 즉시 갱신
  const { data: all, isLoading, isError } = useProducts(undefined, sort);

  function setParams(patch: Record<string, string | undefined>, resetPage = true) {
    const next = new URLSearchParams(params.toString());
    Object.entries(patch).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)));
    if (resetPage) next.delete("page");
    const qs = next.toString();
    router.push(`${pathname}${qs ? `?${qs}` : ""}#products`, { scroll: false });
  }

  // 카테고리별 카운트 (검색어 반영)
  const searched = (all ?? []).filter((p) => !q || p.name.toLowerCase().includes(q.toLowerCase()));
  const counts: Record<string, number> = { __all: searched.length };
  for (const c of CATEGORIES) counts[c] = searched.filter((p) => p.category === c).length;
  const dealCount = searched.filter(isDiscounted).length;

  // 화면 필터
  let filtered = searched;
  if (category) filtered = filtered.filter((p) => p.category === category);
  if (deal) filtered = filtered.filter(isDiscounted);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, totalPages);
  const pageItems = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  return (
    <div id="products" className="scroll-mt-24">
      <div className="flex flex-col gap-8 lg:flex-row lg:gap-10">
        {/* ── 사이드바 ── */}
        <aside className="lg:w-56 lg:shrink-0">
          <div className="lg:sticky lg:top-24">
            <SidebarSection label="카테고리">
              <SidebarItem
                active={!category}
                onClick={() => setParams({ category: undefined })}
                label="전체상품"
                count={counts.__all}
              />
              {CATEGORIES.map((c) => (
                <SidebarItem
                  key={c}
                  active={category === c}
                  onClick={() => setParams({ category: c })}
                  label={c}
                  count={counts[c]}
                />
              ))}
            </SidebarSection>

            <SidebarSection label="정렬">
              {SORTS.map((s) => (
                <SidebarItem
                  key={s.value}
                  active={sort === s.value}
                  onClick={() => setParams({ sort: s.value === "latest" ? undefined : s.value })}
                  label={s.label}
                />
              ))}
            </SidebarSection>

            <SidebarSection label="필터">
              <SidebarItem
                active={deal}
                onClick={() => setParams({ deal: deal ? undefined : "1" })}
                label="할인상품"
                count={dealCount}
              />
            </SidebarSection>
          </div>
        </aside>

        {/* ── 그리드 ── */}
        <div className="min-w-0 flex-1">
          {/* 활성 필터 요약 */}
          <div className="mb-5 flex flex-wrap items-center gap-2 text-sm text-muted">
            {q && <span className="font-medium text-ink">{`'${q}' 검색결과`}</span>}
            <span>
              {category ?? "전체"}
              {deal && " · 할인"} <span className="tabular text-ink">{filtered.length}</span>개
            </span>
          </div>

          {isLoading && <GridSkeleton />}
          {isError && <p className="py-20 text-center text-danger">상품을 불러오지 못했습니다.</p>}
          {!isLoading && !isError && pageItems.length === 0 && (
            <p className="py-20 text-center text-muted">조건에 맞는 상품이 없어요.</p>
          )}

          {pageItems.length > 0 && (
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
              {pageItems.map((p, i) => (
                <div key={p.id} className="rise h-full" style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}>
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <Pagination
              page={current}
              totalPages={totalPages}
              onPage={(p) => setParams({ page: p === 1 ? undefined : String(p) }, false)}
            />
          )}
        </div>
      </div>
    </div>
  );
}

/* ───────── 사이드바 조각 ───────── */
function SidebarSection({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-border py-4 first:pt-0">
      <p className="eyebrow mb-2 text-muted">{label}</p>
      <div className="flex flex-col">{children}</div>
    </div>
  );
}

function SidebarItem({
  active,
  onClick,
  label,
  count,
}: {
  active?: boolean;
  onClick: () => void;
  label: string;
  count?: number;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={`flex items-center justify-between rounded-md px-2.5 py-2 text-sm transition ${
        active ? "bg-brand-soft font-semibold text-ink" : "text-ink-2 hover:bg-black/[0.04] hover:text-ink"
      }`}
    >
      <span>{label}</span>
      {count != null && (
        <span
          className={`tabular text-xs ${active ? "text-brand-strong" : "text-muted"}`}
        >
          {count}
        </span>
      )}
    </button>
  );
}

/* ───────── 페이지네이션 ───────── */
function Pagination({
  page,
  totalPages,
  onPage,
}: {
  page: number;
  totalPages: number;
  onPage: (p: number) => void;
}) {
  const pages = pageList(page, totalPages);
  return (
    <nav className="mt-10 flex items-center justify-center gap-1.5 text-sm">
      <button
        onClick={() => onPage(page - 1)}
        disabled={page <= 1}
        className="rounded-md px-3 py-2 text-ink-2 transition hover:bg-black/[0.04] disabled:opacity-30"
      >
        ← 이전
      </button>
      {pages.map((p, i) =>
        p === "…" ? (
          <span key={`gap${i}`} className="px-1.5 text-muted">
            …
          </span>
        ) : (
          <button
            key={p}
            onClick={() => onPage(p as number)}
            aria-current={p === page}
            className={`grid h-9 min-w-9 place-items-center rounded-md px-2 tabular transition ${
              p === page ? "bg-ink font-semibold text-surface" : "text-ink-2 hover:bg-black/[0.04]"
            }`}
          >
            {p}
          </button>
        ),
      )}
      <button
        onClick={() => onPage(page + 1)}
        disabled={page >= totalPages}
        className="rounded-md px-3 py-2 text-ink-2 transition hover:bg-black/[0.04] disabled:opacity-30"
      >
        다음 →
      </button>
    </nav>
  );
}

// 1 2 3 … 9 10 형태 압축
function pageList(page: number, total: number): (number | "…")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const out: (number | "…")[] = [1];
  const lo = Math.max(2, page - 1);
  const hi = Math.min(total - 1, page + 1);
  if (lo > 2) out.push("…");
  for (let i = lo; i <= hi; i++) out.push(i);
  if (hi < total - 1) out.push("…");
  out.push(total);
  return out;
}

function GridSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="aspect-[3/4] animate-pulse rounded-card bg-black/5" />
      ))}
    </div>
  );
}
