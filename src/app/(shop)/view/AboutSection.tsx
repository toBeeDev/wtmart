import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/shared/components/Reveal";

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24 bg-bg-soft">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-2 lg:gap-16">
        {/* 카피 */}
        <Reveal>
          <h2 className="display text-[2rem] font-bold tracking-tight text-ink sm:text-[2.6rem]">
            About Us
          </h2>
          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-ink-2">
            무전기마트는 12년간 한 분야만 깊이 파온 무전기 전문몰입니다. 생활용부터 업무용·LTE까지
            정품만을 취급하며, 용산 직영매장에서 직접 보고 상담받을 수 있습니다.
          </p>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ink-2">
            대량구매와 렌탈, 사후 지원까지 — 현장에 필요한 모든 것을 한 곳에서 해결하세요.
          </p>
          <Link
            href="/#contact"
            className="eyebrow mt-8 inline-flex items-center gap-2 text-ink transition-all hover:gap-3"
          >
            LEARN MORE <span aria-hidden>→</span>
          </Link>
        </Reveal>

        {/* 이미지 */}
        <Reveal delay={0.12} className="relative aspect-[5/4] w-full overflow-hidden border border-border bg-white">
          <Image
            src="/products/p40.png"
            alt="모토로라 생활무전기 모토로라골드"
            fill
            sizes="(max-width:1024px) 100vw, 560px"
            className="object-contain p-10"
          />
        </Reveal>
      </div>
    </section>
  );
}
