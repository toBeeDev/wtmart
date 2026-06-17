import Link from "next/link";

// 브랜드 로고. ★ 로고 이미지를 받으면 여기만 교체하면 됨:
//   public/logo.svg (또는 .png)을 두고 아래 <span class="...mark"> + 텍스트 부분을
//   <Image src="/logo.svg" alt="무전기마트" width={132} height={28} priority /> 로 바꾸면 전 화면에 반영.
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="무전기마트 홈"
      className={`flex shrink-0 items-center gap-2 text-[17px] font-extrabold tracking-tight ${
        light ? "text-white" : "text-ink"
      }`}
    >
      <span className="relative grid h-7 w-7 place-items-center rounded-[9px] bg-brand text-brand-ink">
        <span className="absolute h-2 w-2 rounded-full bg-white" />
        <span className="absolute h-3.5 w-3.5 rounded-full border border-white/70" />
        <span className="absolute h-5 w-5 rounded-full border border-white/35" />
      </span>
      무전기마트
    </Link>
  );
}
