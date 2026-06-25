import Image from "next/image";
import Link from "next/link";
import ShinyText from "@/shared/components/ShinyText";

export function HomeHero() {
  return (
    <section className="relative isolate overflow-hidden bg-bg">
      {/* ── 배경 배너 ── */}
      <Image
        src="/hero1.webp"
        alt="모토로라 톡어바웃 T82 업무용 무전기 — 건설·산업 현장"
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover object-[72%_center]"
      />
      {/* 좌측 가독성 그라데이션 (라이트 → 투명) — 모바일은 더 강한 스크림 */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-bg via-bg/92 to-bg/55 sm:via-bg/85 sm:to-transparent" />

      {/* ── 콘텐츠 ── */}
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="rise max-w-xl py-24 sm:py-32 lg:py-40">
          <h1 className="display text-[2.2rem] font-bold leading-[1.1] tracking-tight sm:text-[3.6rem] sm:leading-[1.08]">
            <span className="block">
              <ShinyText
                text="현장이 믿는"
                color="#1a1a1a"
                shineColor="#9a9a9a"
                speed={3}
                delay={1}
                spread={120}
                direction="left"
              />
            </span>
            <span className="block">
              <ShinyText
                text="모든 무전기."
                color="#1a1a1a"
                shineColor="#9a9a9a"
                speed={3}
                delay={1}
                spread={120}
                direction="left"
              />
            </span>
          </h1>

          <p className="mt-7 max-w-md text-[15px] leading-relaxed text-ink-2 sm:text-base">
            생활용·업무용·LTE 전 라인업을
            <br className="hidden sm:block" />
            정품으로 만나보세요.
          </p>

          <div className="mt-9">
            <Link href="/products" className="btn btn-primary !rounded-none !px-9 !py-4 text-[13px] tracking-[0.12em]">
              SHOP NOW
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
