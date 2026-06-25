import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/shared/components/Reveal";

const CATEGORIES = [
  {
    label: "생활용",
    desc: "캠핑·레저·매장용 컴팩트 무전기",
    href: "/products?category=생활용",
    image: "/products/p28.jpg", // 모토로라 T82
  },
  {
    label: "업무용",
    desc: "현장·관공서·산업용 전문 무전기",
    href: "/products?category=업무용",
    image: "/products/p37.png", // 모토로라 R2
  },
  {
    label: "악세서리",
    desc: "이어마이크·충전 등 무전기 주변기기",
    href: "/products?category=악세서리",
    image: "/products/p34.jpg", // 이어마이크 KUSUNG-301
  },
];

export function CollectionSection() {
  return (
    <section id="collection" className="scroll-mt-24 bg-bg-soft">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        {/* 헤더 */}
        <Reveal className="mx-auto max-w-xl text-center">
          <h2 className="display text-[2rem] font-bold tracking-tight text-ink sm:text-[2.6rem]">
            Our Collection
          </h2>
          <p className="mt-3 text-sm text-ink-2 sm:text-[15px]">
            현장에 꼭 맞는 무전기를 용도별로 골라보세요.
          </p>
        </Reveal>

        {/* 카드 그리드 */}
        <Reveal delay={0.1} className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((c) => (
            <Link key={c.label} href={c.href} className="group block">
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-border bg-white">
                <Image
                  src={c.image}
                  alt={`${c.label} 무전기`}
                  fill
                  sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 360px"
                  className="object-contain p-6 transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                />
              </div>
              <h3 className="display mt-5 text-lg font-bold text-ink">{c.label}</h3>
              <p className="mt-1 text-[13px] text-muted">{c.desc}</p>
              <span className="mt-2 inline-flex items-center gap-1.5 text-sm text-ink-2 transition-all group-hover:gap-3 group-hover:text-ink">
                Explore <span aria-hidden>→</span>
              </span>
            </Link>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
