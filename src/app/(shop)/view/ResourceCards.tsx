import Link from "next/link";

const CARDS = [
  {
    title: "자료실",
    desc: "제품 카탈로그·사양서 등 관련 자료를 확인하실 수 있습니다.",
    href: "/coming-soon?title=자료실",
    icon: (
      <svg className="h-10 w-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 3h7l5 5v13H7z" />
        <path d="M14 3v5h5" />
        <path d="M10 13h6M10 17h6" />
      </svg>
    ),
  },
  {
    title: "동영상",
    desc: "영상을 통해 제품의 특징과 사용 방법을 만나보세요.",
    href: "/#guide",
    icon: (
      <svg className="h-10 w-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2.5" y="5" width="19" height="13" rx="2.5" />
        <path d="M10.5 9l5 2.5-5 2.5z" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
];

export function ResourceCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {CARDS.map((c) => (
        <Link
          key={c.title}
          href={c.href}
          className="group relative flex min-h-44 flex-col justify-between overflow-hidden rounded-[14px] bg-ink p-7 text-surface transition hover:bg-ink/90"
        >
          <div className="flex items-start justify-between">
            <div>
              <h3 className="display text-xl font-bold">{c.title}</h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-surface/60">{c.desc}</p>
            </div>
            <span className="text-surface/30 transition group-hover:text-brand">{c.icon}</span>
          </div>
          <span className="mt-6 inline-flex items-center gap-1.5 text-sm text-surface/80 transition group-hover:gap-3">
            View more <span aria-hidden>+</span>
          </span>
        </Link>
      ))}
    </div>
  );
}
