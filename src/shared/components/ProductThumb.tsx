"use client";

import Image from "next/image";
import { useState } from "react";

// 제품 썸네일 — 흰 배경 제품컷. 이미지 없거나 로드 실패 시 무전기 SVG 플레이스홀더(색상 틴트).
export function ProductThumb({
  src,
  alt,
  tint,
  className = "",
}: {
  src: string | null;
  alt: string;
  tint?: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  const showImage = src && !failed;

  return (
    <div className={`relative grid place-items-center overflow-hidden bg-white ${className}`}>
      {showImage ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 50vw, 280px"
          className="object-contain p-5"
          onError={() => setFailed(true)}
          unoptimized
        />
      ) : (
        <WalkieGlyph tint={tint} />
      )}
    </div>
  );
}

function WalkieGlyph({ tint = "#9aa4b2" }: { tint?: string }) {
  return (
    <svg viewBox="0 0 64 64" className="h-2/5 w-2/5" fill="none" aria-hidden>
      {/* 안테나 */}
      <rect x="38" y="4" width="5" height="16" rx="2.5" fill={tint} opacity="0.9" />
      {/* 본체 */}
      <rect x="16" y="16" width="32" height="44" rx="6" fill={tint} opacity="0.18" />
      <rect x="16" y="16" width="32" height="44" rx="6" stroke={tint} strokeWidth="2.5" />
      {/* 화면 */}
      <rect x="22" y="23" width="20" height="11" rx="2" fill={tint} opacity="0.5" />
      {/* 스피커 그릴 */}
      <g fill={tint} opacity="0.6">
        <circle cx="26" cy="44" r="1.6" />
        <circle cx="32" cy="44" r="1.6" />
        <circle cx="38" cy="44" r="1.6" />
        <circle cx="26" cy="50" r="1.6" />
        <circle cx="32" cy="50" r="1.6" />
        <circle cx="38" cy="50" r="1.6" />
      </g>
    </svg>
  );
}
