import Image from "next/image";
import Link from "next/link";

const USPS = ["100% 정품 보증", "오프라인 직영매장", "대량구매·렌탈"];

const STATS = [
  { value: "12년+", label: "무전기 전문 운영" },
  { value: "10,000+", label: "누적 거래처" },
  { value: "용산", label: "오프라인 직영매장" },
  { value: "100%", label: "정품 취급" },
];

export function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-bg">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 pb-10 pt-14 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:pb-12 lg:pt-20">
        {/* ── 카피 ── */}
        <div className="rise lg:col-span-6">
          <p className="eyebrow text-brand">RADIO SPECIALIST · 무전기 전문몰</p>

          <h1 className="display mt-5 text-[2.4rem] font-bold leading-[1.16] tracking-tight text-ink sm:text-[3.3rem]">
            현장이 믿고 쓰는
            <br />
            무전기 전문몰
          </h1>

          <p className="mt-5 max-w-lg text-sm leading-relaxed text-ink-2 sm:text-base">
            생활용·업무용·LTE 전 라인업을 정품으로. 용산 직영매장 상담부터 대량구매·렌탈까지 — 무전기에 필요한 모든
            것을 무전기마트 한 곳에서 해결하세요.
          </p>

          {/* USP 칩 */}
          <ul className="mt-6 flex flex-wrap gap-2">
            {USPS.map((u) => (
              <li key={u} className="flex items-center gap-1.5 rounded-full border border-border bg-surface px-3.5 py-2 text-[13px] text-ink-2">
                <svg className="h-3.5 w-3.5 text-brand" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
                {u}
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/products" className="btn btn-primary !rounded-full !px-7">
              제품 둘러보기 <span aria-hidden>→</span>
            </Link>
            <Link href="/#contact" className="btn btn-outline !rounded-full !px-7">
              대량구매·렌탈 문의
            </Link>
          </div>
        </div>

        {/* ── 비주얼 ── */}
        <div className="relative lg:col-span-6">
          <div className="relative mx-auto aspect-[5/4] w-full max-w-lg">
            <div className="absolute right-[6%] top-1/2 h-[82%] w-[82%] -translate-y-1/2 rounded-full border border-brand/25" />
            <div className="absolute inset-0 overflow-hidden rounded-[14px]">
              <Image src="/hero-radio.jpg" alt="무전기마트 대표 제품" fill priority sizes="(max-width:1024px) 100vw, 560px" className="object-cover" />
            </div>
          </div>
        </div>
      </div>

      {/* ── 신뢰 지표 스트립 ── */}
      <div className="border-t border-border bg-surface/60">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-border px-5 sm:px-8 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="px-4 py-6 first:pl-0 sm:py-7">
              <dt className="display text-2xl font-bold tabular text-ink sm:text-3xl">{s.value}</dt>
              <dd className="mt-1 text-xs text-muted sm:text-sm">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
