"use client";

// 푸터 — 라이트/클린 (흑백): 로고+사업자정보 | 내비 컬럼 / 모바일 아코디언 / 하단 카피라이트
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type FooterLink = { label: string; href?: string; external?: boolean };
type FooterSection = { title: string; links: FooterLink[] };

const SECTIONS: FooterSection[] = [
  {
    title: "쇼핑",
    links: [
      { label: "전체상품", href: "/products" },
      { label: "생활용", href: "/products?category=생활용" },
      { label: "업무용", href: "/products?category=업무용" },
      { label: "악세서리", href: "/products?category=악세서리" },
      { label: "렌탈", href: "/products?category=렌탈" },
    ],
  },
  {
    title: "회사",
    links: [
      { label: "회사소개", href: "/#about" },
      { label: "문의하기", href: "/#contact" },
    ],
  },
  {
    title: "고객센터",
    links: [
      { label: "010-4920-0778", href: "tel:01049200778" },
      { label: "wtmart@daum.net", href: "mailto:wtmart@daum.net" },
      { label: "평일 09:30 – 18:00" },
    ],
  },
];

const CHANNELS: FooterLink[] = [
  { label: "인스타그램", href: "#", external: true },
  { label: "유튜브", href: "#", external: true },
  { label: "블로그", href: "#", external: true },
];

function FooterLinkItem({ link, className }: { link: FooterLink; className?: string }) {
  const pathname = usePathname();

  if (!link.href) {
    return <span className={className}>{link.label}</span>;
  }
  if (link.href.startsWith("/")) {
    // 이미 같은 경로(전체상품)면 URL이 동일해 라우팅이 안 일어나므로 직접 최상단으로
    const handleClick = () => {
      if (link.href === "/products" && pathname === "/products") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };
    return (
      <Link href={link.href} onClick={handleClick} className={className}>
        {link.label}
      </Link>
    );
  }
  return (
    <a
      href={link.href}
      target={link.external ? "_blank" : undefined}
      rel={link.external ? "noopener noreferrer" : undefined}
      className={className}
    >
      {link.label}
    </a>
  );
}

function FooterAccordion({ section }: { section: FooterSection }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-border">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between py-4 text-sm font-semibold text-ink"
        aria-expanded={open}
      >
        {section.title}
        <svg
          className={`h-4 w-4 text-muted transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      <div className={`overflow-hidden transition-[max-height] duration-300 ease-out ${open ? "max-h-96" : "max-h-0"}`}>
        <ul className="space-y-1 pb-4">
          {section.links.map((link) => (
            <li key={link.label}>
              <FooterLinkItem
                link={link}
                className="block py-1.5 text-[13px] text-ink-2 transition-colors hover:text-ink"
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
        {/* 상단: 로고+사업자정보 | 내비 */}
        <div className="flex w-full flex-col justify-between gap-10 lg:flex-row lg:items-start">
          {/* 좌측: 로고 + 사업자 정보 */}
          <div className="flex w-full flex-col gap-5 lg:max-w-xs">
            <Link href="/" aria-label="무전기마트 홈" className="inline-flex">
              <span className="display text-xl font-bold tracking-tight text-ink">무전기마트</span>
            </Link>
            <div className="space-y-1 text-[12px] leading-relaxed text-muted">
              <p className="text-xs font-medium text-ink-2">무전기마트 · 대표 김태환</p>
              <p>사업자등록번호 493-38-01602</p>
              <p>통신판매업신고 2025-서울용산-0901</p>
              <p>개인정보보호책임자 김태환</p>
              <address className="not-italic">(04371) 서울특별시 용산구 새창로 181, 선인상가 21동 1199호</address>
            </div>
          </div>

          {/* 우측: 내비 — 데스크탑 grid */}
          <div className="hidden shrink-0 gap-12 sm:grid sm:grid-cols-3">
            {SECTIONS.map((section) => (
              <div key={section.title}>
                <h3 className="mb-3 text-[13px] font-bold text-ink">{section.title}</h3>
                <ul className="space-y-2.5">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <FooterLinkItem
                        link={link}
                        className="text-[13px] text-ink-2 transition-colors hover:text-ink"
                      />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* 우측: 내비 — 모바일 아코디언 */}
          <div className="w-full sm:hidden">
            {SECTIONS.map((section) => (
              <FooterAccordion key={section.title} section={section} />
            ))}
          </div>
        </div>

        {/* 구분선 */}
        <hr className="my-8 border-border" />

        {/* 하단: 카피라이트 + 채널 */}
        <div className="flex flex-col justify-between gap-4 text-xs md:flex-row md:items-center">
          <p className="order-2 text-muted md:order-1">© 2026 무전기마트. All rights reserved.</p>
          <nav className="order-1 flex flex-wrap gap-x-5 gap-y-2 md:order-2" aria-label="채널">
            {CHANNELS.map((link) => (
              <FooterLinkItem
                key={link.label}
                link={link}
                className="text-ink-2 transition-colors hover:text-ink"
              />
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
