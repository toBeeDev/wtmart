"use client";

import Link from "next/link";
import { useState } from "react";
import { useProducts } from "../model/queries";
import { ProductThumb } from "@/shared/components/ProductThumb";

export function ProductShowcase() {
  const { data: all } = useProducts(undefined, "latest");
  const items = (all ?? []).slice(0, 8);
  const [idx, setIdx] = useState(0);

  if (items.length === 0) return null;

  const n = items.length;
  const cur = items[idx];
  const move = (d: number) => setIdx((i) => (i + d + n) % n);

  return (
    <div id="showcase" className="scroll-mt-24">
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
        {/* 텍스트 */}
        <div key={`txt${idx}`} className="rise order-2 lg:order-1">
          <div className="flex items-center justify-between gap-4">
            <p className="eyebrow text-muted">{cur.category} 라인업</p>
            {/* 컨트롤 */}
            <div className="flex items-center gap-2.5">
              <span className="text-sm tabular text-muted">
                <span className="font-semibold text-ink">0{idx + 1}</span> / 0{n}
              </span>
              <ArrowBtn dir="left" onClick={() => move(-1)} />
              <ArrowBtn dir="right" onClick={() => move(1)} />
            </div>
          </div>

          <h2 className="display mt-3 text-[2rem] font-bold leading-tight sm:text-[2.6rem]">{cur.name}</h2>
          {cur.summary && <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-2">{cur.summary}</p>}
          <p className="mt-4 flex items-center gap-2 text-sm text-muted">
            <span className="text-brand">◉</span>
            방수·방진, 장거리 송수신, 비상 알림, 멀티 채널 등
          </p>
          <Link href={`/products/${cur.id}`} className="btn btn-primary !rounded-full mt-7 !px-7">
            View More <span aria-hidden>+</span>
          </Link>
        </div>

        {/* 이미지 */}
        <div className="relative order-1 lg:order-2">
          <div className="relative mx-auto aspect-square w-full max-w-md">
            <div className="absolute right-[6%] top-[8%] h-[80%] w-[80%] rounded-[44%_56%_52%_48%/52%_44%_56%_48%] bg-brand-soft/70" />
            <div className="absolute inset-0">
              <ProductThumb
                key={`img${idx}`}
                src={cur.thumbnailUrl}
                alt={cur.name}
                tint={cur.colors?.[0]}
                className="rise h-full w-full !bg-transparent"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ArrowBtn({ dir, onClick }: { dir: "left" | "right"; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      aria-label={dir === "left" ? "이전" : "다음"}
      className="grid h-9 w-9 place-items-center rounded-full border border-border text-ink-2 transition hover:border-ink hover:text-ink"
    >
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d={dir === "left" ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"} />
      </svg>
    </button>
  );
}
