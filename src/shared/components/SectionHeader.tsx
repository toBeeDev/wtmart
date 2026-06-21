import Link from "next/link";

// LG전자식 섹션 헤더 — 좌측 타이틀+서브, 우측 "더보기". 전 섹션 공통 리듬.
export function SectionHeader({
  title,
  subtitle,
  moreHref,
  moreLabel = "더보기",
}: {
  title: string;
  subtitle?: string;
  moreHref?: string;
  moreLabel?: string;
}) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4">
      <div>
        <h2 className="display text-2xl sm:text-[1.9rem]">{title}</h2>
        {subtitle && <p className="mt-2 text-sm font-light text-muted sm:text-[15px]">{subtitle}</p>}
      </div>
      {moreHref && (
        <Link
          href={moreHref}
          className="shrink-0 border-b border-ink/30 pb-0.5 text-sm text-ink-2 transition hover:border-ink hover:text-ink"
        >
          {moreLabel}
        </Link>
      )}
    </div>
  );
}
