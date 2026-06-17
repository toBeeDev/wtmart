import Image from "next/image";
import Link from "next/link";

export function HomeHero() {
  return (
    <section className="relative flex min-h-[58vh] w-full items-center overflow-hidden sm:min-h-[62vh]">
      {/* 배경 사진 */}
      <Image src="/hero.jpg" alt="" fill priority sizes="100vw" className="object-cover object-center" />
      {/* 가독성 오버레이 */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/15" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25" />

      {/* 콘텐츠 */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-12 pt-16 sm:px-6">
        <div className="max-w-xl text-white">
          <span className="rise inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-medium backdrop-blur-md">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand" />
            신상품 무전기 전문몰
          </span>

          <h1 className="rise mt-4 text-[2rem] font-extrabold leading-[1.14] tracking-tight sm:text-[2.8rem]" style={{ animationDelay: "60ms" }}>
            어디서나 끊김 없는
            <br />
            교신, 무전기마트
          </h1>

          <p className="rise mt-3 max-w-md text-sm leading-relaxed text-white/75 sm:text-base" style={{ animationDelay: "140ms" }}>
            생활용·업무용·LTE 무전기와 악세서리. 5만원 이상 무료배송, 토스 안전결제.
          </p>

          <div className="rise mt-7" style={{ animationDelay: "220ms" }}>
            <Link href="#products" className="btn btn-primary btn-lg shadow-lift">
              상품 둘러보기
              <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
