import Image from "next/image";

// 슬기로운 무전기 생활 — 유튜브 사용법/리뷰 영상 카드. (실제 영상 링크)
const GUIDES = [
  { id: "u1wp3bA83Pk", tag: "사용가이드", title: "디지털 생활무전기 초간단 채널 복사하기" },
  { id: "PrEQXGaqVSE", tag: "사용가이드", title: "모토로라 T82 채널 변경, 이렇게 하세요" },
  { id: "n4V4EZ2Jsts", tag: "악세서리 활용", title: "무전기 넥마이크 200% 활용하는 법" },
  { id: "WfBLBUhQ6mU", tag: "제품 리뷰", title: "생활무전기 T82, 제대로 살펴보기" },
];

export function GuideSection() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {GUIDES.map((g) => (
        <a
          key={g.id}
          href={`https://www.youtube.com/watch?v=${g.id}`}
          target="_blank"
          rel="noopener noreferrer"
          className="group block"
        >
          <div className="relative aspect-video overflow-hidden rounded-card bg-bg">
            <Image
              src={`https://img.youtube.com/vi/${g.id}/hqdefault.jpg`}
              alt={g.title}
              fill
              sizes="(max-width: 1024px) 50vw, 280px"
              className="object-cover transition duration-300 group-hover:scale-105"
            />
            {/* 재생 버튼 */}
            <span className="absolute inset-0 grid place-items-center">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-black/55 text-white backdrop-blur transition group-hover:bg-brand">
                <svg className="ml-0.5 h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            </span>
          </div>
          <p className="mt-3 text-xs font-semibold text-brand">{g.tag}</p>
          <h3 className="mt-1 line-clamp-2 font-semibold leading-snug text-ink group-hover:text-brand">{g.title}</h3>
        </a>
      ))}
    </div>
  );
}
