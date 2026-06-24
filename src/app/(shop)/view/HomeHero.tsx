import Image from "next/image";
import Link from "next/link";

export function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-bg">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 pb-16 pt-16 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:pb-24 lg:pt-24">
        {/* ── 카피 ── */}
        <div className="rise lg:col-span-6">
          <p className="eyebrow text-ink-2">NEW LINEUP · 무전기 전문몰</p>

          <h1 className="display mt-6 text-[2.9rem] font-bold leading-[1.05] tracking-tight text-ink sm:text-[4.4rem]">
            현장이 믿는
            <br />
            모든 무전기.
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

        {/* ── 비주얼 ── */}
        <div className="relative lg:col-span-6">
          <div className="relative mx-auto aspect-[5/6] w-full max-w-md overflow-hidden border border-border bg-white">
            <Image
              src="/products/p28.jpg"
              alt="모토로라 생활무전기 T82 2대 풀세트"
              fill
              priority
              sizes="(max-width:1024px) 100vw, 480px"
              className="object-contain p-8"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
