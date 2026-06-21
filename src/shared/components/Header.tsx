"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useSession, signIn, signOut } from "next-auth/react";
import { useCartStore, cartCount } from "@/shared/stores/cartStore";

const NAV = [
  { label: "PRODUCT", href: "/products" },
  { label: "SERVICE", href: "/#resources" },
  { label: "NEWS", href: "/#news" },
];

export function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session } = useSession();
  const isCustomer = session?.user?.role === "customer";

  const hasHydrated = useCartStore((s) => s._hasHydrated);
  const items = useCartStore((s) => s.items);
  const count = hasHydrated ? cartCount(items) : 0;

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
              className={`text-[13px] font-medium tracking-[0.14em] transition hover:text-ink ${
                active(n.href) ? "text-ink" : "text-ink-2"
              }`}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        {/* 우측 유틸 */}
        <div className="ml-auto flex items-center gap-1 lg:ml-9 lg:gap-2">
          {/* 언어 (데스크탑) */}
          <div className="mr-1 hidden items-center gap-1.5 text-[11px] tracking-wider text-muted lg:flex">
            <span className="font-semibold text-ink">KR</span>
            <span className="text-border">·</span>
            <span className="cursor-default">EN</span>
            <span className="text-border">·</span>
            <span className="cursor-default">CH</span>
          </div>

          <IconBtn label="검색" onClick={() => setSearchOpen((v) => !v)}>
            <SearchIcon />
          </IconBtn>

          {isCustomer ? (
            <Link href="/orders" className="grid h-9 w-9 place-items-center rounded-full text-ink-2 transition hover:bg-black/[0.04] hover:text-ink" title="내 주문">
              <UserIcon />
            </Link>
          ) : (
            <IconBtn label="로그인" onClick={() => signIn("kakao")}>
              <UserIcon />
            </IconBtn>
          )}

          <Link href="/cart" className="relative grid h-9 w-9 place-items-center rounded-full text-ink-2 transition hover:bg-black/[0.04] hover:text-ink" title="장바구니">
            <BagIcon />
            {count > 0 && (
              <span className="absolute right-0.5 top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-brand px-1 text-[10px] font-bold text-brand-ink tabular">
                {count}
              </span>
            )}
          </Link>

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
                onClick={() => setMenuOpen(false)}
                className="border-b border-border/70 py-3.5 text-sm font-medium tracking-[0.12em] text-ink-2 transition hover:text-ink"
              >
                {n.label}
              </Link>
            ))}
            <div className="flex items-center justify-between py-3.5 text-sm">
              <span className="tracking-wider text-muted">
                <span className="font-semibold text-ink">KR</span> · EN · CH
              </span>
              {isCustomer ? (
                <button onClick={() => { signOut({ callbackUrl: "/" }); setMenuOpen(false); }} className="text-ink-2 hover:text-ink">
                  로그아웃
                </button>
              ) : (
                <button onClick={() => signIn("kakao")} className="text-ink-2 hover:text-ink">로그인</button>
              )}
            </div>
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
function UserIcon() {
  return (
    <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-3.3 3.6-6 8-6s8 2.7 8 6" />
    </svg>
  );
}
function BagIcon() {
  return (
    <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 7h12l-1 13H7L6 7z" />
      <path d="M9 7a3 3 0 0 1 6 0" />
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
