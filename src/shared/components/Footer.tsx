// 푸터 — 다크 라운드 카드형: 브랜드 + 빠른 링크 + 고객센터/결제 정보 + 사업자정보 + SNS
import Link from "next/link";

const QUICK = [
  { label: "전체상품", href: "/products" },
  { label: "회사소개", href: "/#about" },
  { label: "이용안내", href: "/#contact" },
];

export function Footer() {
  return (
    <footer className="relative mt-auto w-full overflow-hidden border-t border-white/10 bg-neutral-950 text-white">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.05] via-transparent to-white/[0.08]" />

      <div className="relative mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:py-16">
        <div className="contents">
          {/* 상단 */}
          <div className="flex flex-col items-start justify-between gap-10 lg:flex-row">
            {/* 브랜드 */}
            <div className="max-w-md">
              <Link href="/" className="inline-flex items-center gap-3" aria-label="무전기마트 홈">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-zinc-900 shadow-sm ring-1 ring-white/10">
                  <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="7" y="9" width="9" height="12" rx="1.5" />
                    <path d="M13 9V5.5a1.5 1.5 0 0 1 3 0V7" />
                    <path d="M10 13h3M10 16h3" />
                    <path d="M18.5 8.5a4 4 0 0 1 0 4M20.8 6.2a7 7 0 0 1 0 8.6" />
                  </svg>
                </span>
                <span className="display text-base font-bold tracking-tight">무전기마트</span>
              </Link>
              <p className="mt-4 text-sm leading-relaxed text-white/70">
                현장이 믿는 모든 무전기. 생활용·업무용·LTE 전 라인업을 정품으로 만나보세요.
              </p>
              <nav className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/60">
                {QUICK.map((q) => (
                  <Link key={q.href} href={q.href} className="transition hover:text-white">
                    {q.label}
                  </Link>
                ))}
              </nav>
            </div>

            {/* 정보 컬럼 */}
            <div className="grid w-full grid-cols-1 gap-8 sm:grid-cols-2 lg:w-auto">
              <div>
                <p className="text-sm font-medium tracking-tight text-white/80">고객센터</p>
                <ul className="mt-3 space-y-3 text-sm text-white/70">
                  <li>
                    <span className="block text-xs text-white/40">상담 · 주문 전화</span>
                    <a href="tel:01049200778" className="transition hover:text-white">010-4920-0778</a>
                  </li>
                  <li>
                    <span className="block text-xs text-white/40">이메일</span>
                    <a href="mailto:wtmart@daum.net" className="transition hover:text-white">wtmart@daum.net</a>
                  </li>
                  <li>
                    <span className="block text-xs text-white/40">운영시간</span>
                    평일 09:30 – 18:00 <span className="text-white/40">(주말·공휴일 휴무)</span>
                  </li>
                </ul>
              </div>
              <div>
                <p className="text-sm font-medium tracking-tight text-white/80">무통장 입금</p>
                <ul className="mt-3 space-y-3 text-sm text-white/70">
                  <li>
                    <span className="block text-xs text-white/40">신한은행</span>
                    <span className="tabular">110-569-647014</span>
                  </li>
                  <li>
                    <span className="block text-xs text-white/40">예금주</span>
                    김태환
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* 사업자 정보 */}
          <div className="mt-10 space-y-1.5 border-t border-white/10 pt-6 text-xs leading-relaxed text-white/50">
            <p>상호명 무전기마트 · 대표 김태환 · 개인정보보호책임자 김태환</p>
            <p>주소 (04371) 서울특별시 용산구 새창로 181, 선인상가 21동 1199호</p>
            <p>사업자등록번호 493-38-01602 · 통신판매업신고 2025-서울용산-0901</p>
          </div>

          {/* 하단 바 */}
          <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
            <p className="text-xs text-white/60">© 2026 무전기마트. All rights reserved.</p>
            <div className="flex items-center gap-2">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-white/80 ring-1 ring-white/10 transition hover:bg-white/10 hover:text-white"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

const SOCIALS: { label: string; href: string; icon: React.ReactNode }[] = [
  {
    label: "Instagram",
    href: "#",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "#",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
        <path d="m10 15 5-3-5-3z" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "#",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: "Twitter",
    href: "#",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
      </svg>
    ),
  },
  {
    label: "카카오톡",
    href: "#",
    icon: <span className="text-[9px] font-bold leading-none">TALK</span>,
  },
  {
    label: "네이버 블로그",
    href: "#",
    icon: <span className="text-[9px] font-bold leading-none">blog</span>,
  },
];
