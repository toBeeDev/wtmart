// 콘텐츠 폭 제한 래퍼. 레이아웃은 풀폭이고 각 페이지가 필요 시 이걸로 감싼다.
export function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`mx-auto w-full max-w-5xl px-4 py-7 ${className}`}>{children}</div>;
}
