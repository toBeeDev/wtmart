"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";

export function AdminNav() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const isAdmin = session?.user?.role === "admin";

  if (pathname === "/admin/login") return null; // 로그인 페이지엔 네비 숨김

  return (
    <header className="border-b border-border bg-surface">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-6 px-4">
        <Link href="/admin/products" className="font-bold">
          무전기마트 어드민
        </Link>
        <nav className="flex gap-4 text-sm">
          <Tab href="/admin/products" active={pathname.startsWith("/admin/products")}>
            상품
          </Tab>
          <Tab href="/admin/orders" active={pathname.startsWith("/admin/orders")}>
            주문
          </Tab>
        </nav>
        {isAdmin && (
          <button
            onClick={() => signOut({ callbackUrl: "/admin/login" })}
            className="ml-auto text-sm text-muted hover:text-ink"
          >
            로그아웃
          </button>
        )}
      </div>
    </header>
  );
}

function Tab({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className={active ? "font-medium text-ink" : "text-muted hover:text-ink"}
    >
      {children}
    </Link>
  );
}
