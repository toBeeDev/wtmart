import Link from "next/link";
import { SectionHeader } from "@/shared/components/SectionHeader";

const CARE = [
  { emoji: "🧰", title: "A/S · 수리 접수", desc: "고장·점검이 필요할 때 빠르게 접수하세요", href: "/coming-soon?title=A/S+접수" },
  { emoji: "📦", title: "무전기 렌탈 상담", desc: "행사·현장용 대량 렌탈 견적을 받아보세요", href: "/coming-soon?title=렌탈+상담" },
];

const GUIDE = [
  { emoji: "🏢", title: "대량구매 견적 문의", desc: "관공서·기업 전용 대량구매 견적", href: "/coming-soon?title=대량구매+견적" },
  { emoji: "📞", title: "고객센터 1600-0000", desc: "평일 10:00–18:00 전화 상담", href: "/coming-soon?title=고객센터" },
];

export function CareSection() {
  return (
    <div className="space-y-12">
      <div>
        <SectionHeader title="무전기 케어 서비스" subtitle="구매 후에도 안심하고 사용하세요" />
        <div className="grid gap-4 sm:grid-cols-2">
          {CARE.map((c) => (
            <Link
              key={c.title}
              href={c.href}
              className="card card-soft flex items-center gap-4 p-5 transition hover:-translate-y-0.5 hover:shadow-lift"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-soft text-2xl">
                {c.emoji}
              </span>
              <div>
                <h3 className="font-bold text-ink">{c.title}</h3>
                <p className="mt-0.5 text-sm text-muted">{c.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div>
        <SectionHeader title="이용 안내" subtitle="필요한 도움을 더 간단하게" />
        <div className="grid gap-4 sm:grid-cols-2">
          {GUIDE.map((g) => (
            <Link
              key={g.title}
              href={g.href}
              className="card flex items-center gap-4 p-5 transition hover:border-ink/20"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-bg text-xl">{g.emoji}</span>
              <div className="flex-1">
                <h3 className="font-semibold text-ink">{g.title}</h3>
                <p className="mt-0.5 text-sm text-muted">{g.desc}</p>
              </div>
              <svg className="h-5 w-5 shrink-0 text-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 6l6 6-6 6" />
              </svg>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
