import Link from "next/link";
import { NAV_MENUS } from "@/shared/lib/nav";

// 유형별 드롭다운 내비 (데스크탑). 호버 시 패널 노출(순수 CSS group-hover).
// 패널은 가독성을 위해 오버레이/솔리드 무관하게 흰 카드.
export function NavMenu({ light = false }: { light?: boolean }) {
  const topTone = light ? "text-white/85 hover:text-white" : "text-ink-2 hover:text-ink";

  return (
    <nav className="hidden items-center gap-1 lg:flex">
      {NAV_MENUS.map((menu) => (
        <div key={menu.label} className="group relative">
          <button
            className={`flex items-center gap-1 rounded-full px-3 py-2 text-sm font-semibold transition ${topTone}`}
          >
            {menu.label}
            <svg
              className="h-3.5 w-3.5 transition group-hover:rotate-180"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>

          {/* 드롭다운 패널 (pt-2로 버튼-패널 사이 호버 끊김 방지) */}
          <div className="invisible absolute left-1/2 top-full z-50 -translate-x-1/2 pt-2 opacity-0 transition duration-150 group-hover:visible group-hover:opacity-100">
            <div className="min-w-48 rounded-2xl border border-border bg-surface p-2 shadow-lift">
              {menu.items.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-ink-2 transition hover:bg-bg hover:text-ink"
                >
                  {item.label}
                  {item.soon && (
                    <span className="rounded-full bg-brand-soft px-1.5 py-0.5 text-[10px] font-semibold text-brand">
                      준비중
                    </span>
                  )}
                </Link>
              ))}
            </div>
          </div>
        </div>
      ))}
    </nav>
  );
}
