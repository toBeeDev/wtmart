"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const NAV = [
  { label: "전체상품", href: "/products" },
  { label: "회사소개", href: "/#about" },
  { label: "문의하기", href: "/#contact" },
];

export function Header() {
  const router = useRouter();
  const pathname = usePathname();

  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [q, setQ] = useState("");

  function submitSearch(e: React.FormEvent) {
    e.preventDefault();
    const term = q.trim();
    router.push(term ? `/products?q=${encodeURIComponent(term)}` : "/products");
    setSearchOpen(false);
    setMenuOpen(false);
  }

  const active = (href: string) => (href === "/products" ? pathname.startsWith("/products") : false);

  // 같은 경로(전체상품) 재클릭 시 URL이 동일해 라우팅이 일어나지 않으므로 직접 최상단으로
  function handleNavClick(href: string) {
    setMenuOpen(false);
    if (href === "/products" && pathname === "/products") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[68px] max-w-6xl items-center px-5 sm:px-8">
        {/* 로고 */}
        <Link href="/" aria-label="무전기마트 홈" className="shrink-0">
          <span className="display text-xl font-bold tracking-[0.04em] text-ink">무전기마트</span>
        </Link>

        {/* 데스크탑 내비 (중앙) */}
        <nav className="ml-auto hidden items-center gap-9 lg:flex">
          {NAV.map((n) => (
            <Link
              key={n.label}
              href={n.href}
              onClick={() => handleNavClick(n.href)}
              className={`text-sm font-medium transition hover:text-ink ${
                active(n.href) ? "text-ink" : "text-ink-2"
              }`}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        {/* 우측 유틸 */}
        <div className="ml-auto flex items-center gap-1 lg:ml-9 lg:gap-2">
          <IconBtn label="검색" onClick={() => setSearchOpen((v) => !v)}>
            <SearchIcon />
          </IconBtn>

          {/* 모바일 햄버거 */}
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="grid h-9 w-9 place-items-center rounded-full text-ink-2 transition hover:bg-black/[0.04] hover:text-ink lg:hidden"
            aria-label="메뉴"
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* 검색 바 */}
      {searchOpen && (
        <div className="border-t border-border bg-surface">
          <form onSubmit={submitSearch} className="mx-auto flex max-w-6xl items-center gap-2 px-5 py-3 sm:px-8">
            <input
              autoFocus
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="찾는 무전기를 검색하세요"
              className="input flex-1"
            />
            <button type="submit" className="btn btn-primary">검색</button>
          </form>
        </div>
      )}

      {/* 모바일 메뉴 */}
      {menuOpen && (
        <div className="border-t border-border bg-surface lg:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col px-5 py-2 sm:px-8">
            {NAV.map((n) => (
              <Link
                key={n.label}
                href={n.href}
                onClick={() => handleNavClick(n.href)}
                className="border-b border-border/70 py-3.5 text-sm font-medium text-ink-2 transition hover:text-ink"
              >
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

function IconBtn({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      title={label}
      aria-label={label}
      className="grid h-9 w-9 place-items-center rounded-full text-ink-2 transition hover:bg-black/[0.04] hover:text-ink"
    >
      {children}
    </button>
  );
}

function SearchIcon() {
  return (
    <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.2-3.2" />
    </svg>
  );
}
function MenuIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}
function CloseIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}
