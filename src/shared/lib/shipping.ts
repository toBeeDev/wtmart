// 배송비 규칙 (서버 상수, 운영 확정 전 기본값). §5.3
// 고정 배송비 + 일정 금액 이상 무료. 금액 계산은 항상 서버에서.
export const FREE_SHIPPING_THRESHOLD = 50_000;
export const BASE_SHIPPING_FEE = 3_000;

export function calcShippingFee(itemsAmount: number): number {
  return itemsAmount >= FREE_SHIPPING_THRESHOLD ? 0 : BASE_SHIPPING_FEE;
}
