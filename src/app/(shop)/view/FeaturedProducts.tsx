import Link from "next/link";
import { demoList } from "@/shared/lib/devSeed";
import { ProductCard } from "./ProductCard";
import { Reveal } from "@/shared/components/Reveal";
import type { ProductListItem } from "../model/types";

// 홈 베스트셀러 — 서버 컴포넌트에서 카탈로그를 직접 읽어 렌더 (8개)
export function FeaturedProducts() {
  const items = demoList(undefined, undefined).slice(0, 8) as ProductListItem[];
  if (items.length === 0) return null;

  return (
    <section id="featured" className="scroll-mt-24 bg-bg">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-ink-2">BEST SELLER</p>
            <h2 className="display mt-3 text-[2rem] font-bold tracking-tight text-ink sm:text-[2.6rem]">
              많이 찾는 무전기
            </h2>
          </div>
          <Link
            href="/products"
            className="eyebrow hidden shrink-0 items-center gap-2 text-ink transition-all hover:gap-3 sm:inline-flex"
          >
            전체 상품 <span aria-hidden>→</span>
          </Link>
        </Reveal>

        <Reveal delay={0.1} className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </Reveal>

        <div className="mt-10 text-center sm:hidden">
          <Link href="/products" className="btn btn-outline !rounded-none !px-8">
            전체 상품 보기
          </Link>
        </div>
      </div>
    </section>
  );
}
