// 푸터 — 기업형: 본사/공장 주소·연락처, Family Site, 약관/개인정보, 맨위로.
// 실제 사업자 정보는 운영 확정 시 교체.
import Link from "next/link";
import { ScrollTopButton } from "./ScrollTopButton";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        {/* 상단: 로고 + Family Site */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-8">
          <span className="display text-lg font-bold tracking-[0.04em] text-ink">무전기마트</span>
          <div className="flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm text-ink-2">
            Family Site
            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </div>
        </div>

        {/* 주소/연락처 */}
        <div className="mt-8 space-y-2 text-[13px] leading-relaxed text-ink-2">
          <p>
            <span className="mr-3 inline-block w-10 font-semibold text-ink">본사</span>
            21692 인천광역시 남동구 남동동로 94번길 45, 150B-11L
          </p>
          <p>
            <span className="mr-3 inline-block w-10 font-semibold text-ink">2공장</span>
            21692 인천광역시 남동구 남동동로 84번길 남동지식산업센터 115/122/220호
          </p>
          <p>
            <span className="mr-3 inline-block w-10 font-semibold text-ink">전화</span>
            1600-0000 · 팩스 032-822-3318 (평일 10:00–18:00)
          </p>
          <p className="text-muted">
            상호 (주)무전기마트 · 대표 홍길동 · 사업자등록번호 000-00-00000 · 통신판매업신고 2026-서울-00000
          </p>
          <p className="text-muted">구매안전(에스크로) 서비스 — 토스페이먼츠(주)를 통해 안전거래를 보장합니다.</p>
        </div>

        {/* 하단 */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
          <p className="text-xs text-muted">Copyright © 2026 무전기마트 Corporation. All rights reserved.</p>
          <div className="flex items-center gap-5 text-[13px]">
            <Link href="/policy/terms" className="text-ink-2 transition hover:text-ink">이용약관</Link>
            <Link href="/policy/privacy" className="font-semibold text-ink transition hover:text-brand">개인정보취급방침</Link>
            <ScrollTopButton />
          </div>
        </div>
      </div>
    </footer>
  );
}
