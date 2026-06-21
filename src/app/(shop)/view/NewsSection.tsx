import Link from "next/link";

const NEWS = [
  { title: "홈페이지를 새롭게 오픈하였습니다.", desc: "무전기마트 공식몰이 새 단장했습니다. 많은 이용 부탁드립니다.", date: "2026-06-21", href: "/coming-soon?title=공지사항" },
  { title: "여름맞이 생활무전기 기획전 안내", desc: "베스트셀러 생활용 무전기를 특별가로 만나보세요.", date: "2026-06-10", href: "/products?category=생활용" },
  { title: "업무용 LTE 무전기 신규 입고", desc: "전국망 LTE 모델이 새롭게 입고되었습니다.", date: "2026-05-28", href: "/products?category=LTE" },
];

export function NewsSection() {
  return (
    <div>
      <div className="flex items-end justify-between border-b-2 border-ink pb-4">
        <h2 className="display text-[2rem] font-bold tracking-tight sm:text-[2.4rem]">NEWS</h2>
        <Link href="/coming-soon?title=공지사항" className="inline-flex items-center gap-1.5 text-sm text-ink-2 transition hover:gap-3 hover:text-ink">
          View More <span aria-hidden>+</span>
        </Link>
      </div>

      <ul>
        {NEWS.map((n) => (
          <li key={n.title} className="border-b border-border">
            <Link href={n.href} className="group flex items-center gap-5 py-6">
              <div className="min-w-0 flex-1">
                <h3 className="truncate text-base font-medium text-ink transition group-hover:text-brand">{n.title}</h3>
                <p className="mt-1 truncate text-sm text-muted">{n.desc}</p>
              </div>
              <time className="hidden shrink-0 text-sm tabular text-muted sm:block">{n.date}</time>
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-border text-ink-2 transition group-hover:border-ink group-hover:text-ink">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 6l6 6-6 6" />
                </svg>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
