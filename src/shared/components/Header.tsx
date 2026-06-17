"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useSession, signIn, signOut } from "next-auth/react";
import { useCartStore, cartCount } from "@/shared/stores/cartStore";
import { Logo } from "./Logo";
import { NavMenu } from "./NavMenu";

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const overlay = pathname === "/"; // 홈은 풀블리드 히어로 위 투명 내비

  const { data: session, status } = useSession();
  const hasHydrated = useCartStore((s) => s._hasHydrated);
  const items = useCartStore((s) => s.items);
  const count = hasHydrated ? cartCount(items) : 0;
  const isCustomer = session?.user?.role === "customer";

  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState("");

  function submitSearch(e: React.FormEvent) {
    e.preventDefault();
    const term = q.trim();
    router.push(term ? `/?q=${encodeURIComponent(term)}#products` : "/#products");
    setSearchOpen(false);
  }

  const wrap = overlay
    ? "absolute inset-x-0 top-0 z-40"
    : "sticky top-0 z-40 border-b border-border/70 bg-surface/85 backdrop-blur-xl";
  const tone = overlay ? "text-white" : "text-ink";
  const link = overlay ? "text-white/80 hover:text-white" : "text-ink-2 hover:text-ink";
  const iconBtn = overlay
    ? "text-white/85 hover:bg-white/10 hover:text-white"
    : "text-ink-2 hover:bg-bg hover:text-ink";

  return (
    <header className={wrap}>
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4 sm:px-6">
        {/* 로고 */}
        <Logo light={overlay} />

        {/* 유형별 드롭다운 내비 (데스크탑) */}
        <div className="hidden flex-1 justify-center lg:flex">
          <NavMenu light={overlay} />
        </div>

        {/* 우측 아이콘 */}
        <div className={`ml-auto flex items-center gap-1 lg:ml-0 ${tone}`}>
          <button
            onClick={() => setSearchOpen((v) => !v)}
            className={`grid h-9 w-9 place-items-center rounded-full transition ${iconBtn}`}
            title="검색"
            aria-label="검색"
          >
            <SearchIcon />
          </button>

          {isCustomer ? (
            <Link href="/orders" className={`grid h-9 w-9 place-items-center rounded-full transition ${iconBtn}`} title="내 주문">
              <UserIcon />
            </Link>
          ) : (
            <button
              onClick={() => signIn("kakao")}
              className={`grid h-9 w-9 place-items-center rounded-full transition ${iconBtn}`}
              title="로그인"
              aria-label="로그인"
            >
              <UserIcon />
            </button>
          )}

          <Link href="/cart" className={`relative grid h-9 w-9 place-items-center rounded-full transition ${iconBtn}`} title="장바구니">
            <BagIcon />
            {count > 0 && (
              <span className="absolute right-0.5 top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-brand px-1 text-[10px] font-bold text-brand-ink tabular">
                {count}
              </span>
            )}
          </Link>

          {isCustomer && (
            <button onClick={() => signOut({ callbackUrl: "/" })} className={`ml-1 hidden text-xs font-medium sm:block ${link}`}>
              로그아웃
            </button>
          )}
        </div>
      </div>

      {/* 검색 바 (토글) */}
      {searchOpen && (
        <div className={overlay ? "bg-black/40 backdrop-blur-md" : "border-t border-border bg-surface"}>
          <form onSubmit={submitSearch} className="mx-auto flex max-w-6xl items-center gap-2 px-4 py-3 sm:px-6">
            <input
              autoFocus
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="찾는 무전기를 검색하세요"
              className="input flex-1"
            />
            <button type="submit" className="btn btn-primary">
              검색
            </button>
          </form>
        </div>
      )}
    </header>
  );
}

function SearchIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.2-3.2" />
    </svg>
  );
}
function UserIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-3.3 3.6-6 8-6s8 2.7 8 6" />
    </svg>
  );
}
function BagIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 7h12l-1 13H7L6 7z" />
      <path d="M9 7a3 3 0 0 1 6 0" />
    </svg>
  );
}
