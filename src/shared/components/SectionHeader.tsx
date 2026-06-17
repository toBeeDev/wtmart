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
    <div className="mb-6 flex items-end justify-between gap-4">
      <div>
        <h2 className="text-xl font-extrabold tracking-tight sm:text-[1.6rem]">{title}</h2>
        {subtitle && <p className="mt-1.5 text-sm text-muted sm:text-[15px]">{subtitle}</p>}
      </div>
      {moreHref && (
        <Link href={moreHref} className="shrink-0 text-sm font-medium text-muted transition hover:text-ink">
          {moreLabel} ›
        </Link>
      )}
    </div>
  );
}
