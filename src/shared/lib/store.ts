// 네이버 스마트스토어 연결 설정 — 사이트는 카탈로그 + 구매 이동 링크 역할만 한다.
export const NAVER_STORE_URL = "https://smartstore.naver.com/walkietalkiemart";

// 상품별 스마트스토어 딥링크가 있으면 그쪽으로, 없으면 스토어 메인으로 이동.
// (예: https://smartstore.naver.com/walkietalkiemart/products/12743611536)
export function storeBuyUrl(storeUrl?: string | null): string {
  return storeUrl && storeUrl.trim() ? storeUrl : NAVER_STORE_URL;
}
