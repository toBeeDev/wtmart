// 토스페이먼츠 서버 호출 래퍼.
// ★ secret key는 여기(서버)에서만 사용. client key는 NEXT_PUBLIC_으로 브라우저에.
import "server-only";

const TOSS_API = "https://api.tosspayments.com/v1";

function authHeader(): string {
  const secret = process.env.TOSS_SECRET_KEY;
  if (!secret) throw new Error("TOSS_SECRET_KEY 미설정");
  // 토스 규약: "{secretKey}:" 를 base64. 비밀번호는 비움.
  return "Basic " + Buffer.from(`${secret}:`).toString("base64");
}

export type TossPayment = {
  paymentKey: string;
  orderId: string;
  status: string; // DONE / CANCELED / ...
  totalAmount: number;
  method?: string;
  approvedAt?: string;
  [k: string]: unknown;
};

async function tossFetch<T>(path: string, body: unknown, idempotencyKey?: string): Promise<T> {
  const res = await fetch(`${TOSS_API}${path}`, {
    method: "POST",
    headers: {
      Authorization: authHeader(),
      "Content-Type": "application/json",
      ...(idempotencyKey ? { "Idempotency-Key": idempotencyKey } : {}),
    },
    body: JSON.stringify(body),
    cache: "no-store",
  });
  const data = (await res.json()) as T & { code?: string; message?: string };
  if (!res.ok) {
    // 토스 에러는 { code, message } 형태
    throw new TossError(data.code ?? "TOSS_ERROR", data.message ?? "토스 요청 실패", res.status);
  }
  return data as T;
}

export class TossError extends Error {
  constructor(
    public code: string,
    message: string,
    public httpStatus: number,
  ) {
    super(message);
    this.name = "TossError";
  }
}

/** 결제 승인: 클라가 받은 paymentKey/orderId/amount로 최종 확정. */
export function confirmTossPayment(params: {
  paymentKey: string;
  orderId: string;
  amount: number;
}): Promise<TossPayment> {
  // orderId를 멱등키로 → 동일 주문 중복 confirm 방지
  return tossFetch<TossPayment>("/payments/confirm", params, params.orderId);
}

/** 결제 단건 조회 (웹훅 backstop에서 진위 재확인용). */
export async function getTossPayment(paymentKey: string): Promise<TossPayment> {
  const res = await fetch(`${TOSS_API}/payments/${paymentKey}`, {
    headers: { Authorization: authHeader() },
    cache: "no-store",
  });
  const data = (await res.json()) as TossPayment & { code?: string; message?: string };
  if (!res.ok) throw new TossError(data.code ?? "TOSS_ERROR", data.message ?? "조회 실패", res.status);
  return data;
}

/** 전체 취소(환불). */
export function cancelTossPayment(params: {
  paymentKey: string;
  cancelReason: string;
  idempotencyKey: string;
}): Promise<TossPayment> {
  return tossFetch<TossPayment>(
    `/payments/${params.paymentKey}/cancel`,
    { cancelReason: params.cancelReason },
    params.idempotencyKey,
  );
}
