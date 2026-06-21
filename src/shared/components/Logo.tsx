import Link from "next/link";

// 브랜드 로고. ★ 로고 이미지를 받으면 여기만 교체하면 됨:
//   public/logo.svg (또는 .png)을 두고 아래 <span class="...mark"> + 텍스트 부분을
//   <Image src="/logo.svg" alt="무전기마트" width={132} height={28} priority /> 로 바꾸면 전 화면에 반영.
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="무전기마트 홈"
      className={`group flex shrink-0 items-center gap-2.5 text-[17px] font-medium tracking-tight ${
        light ? "text-white" : "text-ink"
      }`}
    >
      {/* 미니멀 모노톤 마크 — 전파 동심원 */}
      <span className="relative grid h-6 w-6 place-items-center">
        <span className={`absolute h-1.5 w-1.5 rounded-full ${light ? "bg-white" : "bg-ink"}`} />
        <span className={`absolute h-3.5 w-3.5 rounded-full border ${light ? "border-white/55" : "border-ink/45"}`} />
        <span className={`absolute h-6 w-6 rounded-full border ${light ? "border-white/25" : "border-ink/20"}`} />
      </span>
      <span className="display text-[19px]">무전기마트</span>
    </Link>
  );
}
