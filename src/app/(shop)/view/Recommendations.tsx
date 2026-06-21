"use client";

import { useRef } from "react";
import { useProducts } from "../model/queries";
import { ProductCard } from "./ProductCard";

export function Recommendations() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { data: all } = useProducts(undefined, "latest");
  const items = (all ?? []).slice(0, 8);

  function scrollBy(dir: 1 | -1) {
    trackRef.current?.scrollBy({ left: dir * 320, behavior: "smooth" });
  }

  if (items.length === 0) return null;

  return (
    <div>
      <div className="mb-6 flex items-end justify-between gap-4">
        <h2 className="display text-2xl sm:text-[1.7rem]">이런 무전기는 어떠세요</h2>
        <div className="flex items-center gap-2">
          <CarouselBtn dir="left" onClick={() => scrollBy(-1)} />
          <CarouselBtn dir="right" onClick={() => scrollBy(1)} />
        </div>
      </div>

      <div
        ref={trackRef}
        className="-mx-1 flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((p) => (
          <div key={p.id} className="w-[240px] shrink-0 snap-start sm:w-[260px]">
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </div>
  );
}

function CarouselBtn({ dir, onClick }: { dir: "left" | "right"; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      aria-label={dir === "left" ? "이전" : "다음"}
      className="grid h-9 w-9 place-items-center rounded-full border border-border text-ink-2 transition hover:border-ink hover:text-ink"
    >
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d={dir === "left" ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"} />
      </svg>
    </button>
  );
}
