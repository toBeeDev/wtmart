// 푸터 — 전자상거래법 표시의무(사업자정보·통신판매번호·약관·개인정보처리방침).
// 실제 사업자 정보는 운영 확정 시 교체.
import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-surface">
      <div className="mx-auto max-w-5xl px-4 py-10">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium">
          <Link href="/policy/terms" className="text-ink-2 hover:text-ink">
            이용약관
          </Link>
          <Link href="/policy/privacy" className="font-semibold text-ink hover:text-brand">
            개인정보처리방침
          </Link>
          <Link href="/policy/withdrawal" className="text-ink-2 hover:text-ink">
            청약철회 안내
          </Link>
        </div>

        <div className="mt-4 space-y-1 text-xs leading-relaxed text-muted">
          <p>상호 (주)무전기마트 · 대표 홍길동 · 고객센터 1600-0000 (평일 10:00–18:00)</p>
          <p>사업자등록번호 000-00-00000 · 통신판매업신고 2026-서울-00000</p>
          <p>주소 서울특별시 ○○구 ○○로 00</p>
          <p>구매안전(에스크로) 서비스 — 토스페이먼츠(주)를 통해 안전거래를 보장합니다.</p>
        </div>

        <p className="mt-6 text-xs text-muted">© 2026 무전기마트. All rights reserved.</p>
      </div>
    </footer>
  );
}
