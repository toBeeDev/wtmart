// POST /api/payments/webhook  — 토스 웹훅 backstop (리다이렉트 유실 대비).
// ① 서명검증(위조 거부) → ② 토스 API 재조회로 진위확인 → ③ confirm과 동일한 확정함수(pg_tid 멱등).
import type { NextRequest } from "next/server";
import crypto from "node:crypto";
import { fail } from "@/shared/lib/http";
import { getTossPayment } from "@/shared/lib/toss";
import { finalizePaidOrder } from "@/shared/lib/orderService";

// nodejs 런타임 필요 (crypto)
export const runtime = "nodejs";

// 토스 웹훅 서명 검증: raw body를 webhook secret으로 HMAC-SHA256(base64) 한 값과 헤더 비교.
// 헤더/포맷은 토스 개발자센터 문서 기준으로 맞춰야 함(여기선 일반 HMAC 방식).
function verifySignature(rawBody: string, signatureHeader: string | null): boolean {
  const secret = process.env.TOSS_WEBHOOK_SECRET;
  if (!secret || !signatureHeader) return false;

  const expected = crypto.createHmac("sha256", secret).update(rawBody, "utf8").digest("base64");
  // "v1=...." 같은 프리픽스가 붙는 경우 대비
  const provided = signatureHeader.includes("=") ? signatureHeader.split("=").pop()! : signatureHeader;

  const a = Buffer.from(expected);
  const b = Buffer.from(provided);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export async function POST(req: NextRequest) {
  const rawBody = await req.text();
  const signature =
    req.headers.get("tosspayments-webhook-signature") ??
    req.headers.get("TossPayments-Signature");

  // ① 서명검증 — 멱등만으로는 위조를 못 막는다
  if (!verifySignature(rawBody, signature)) {
    return fail("INVALID_SIGNATURE", "웹훅 서명 검증 실패", 401);
  }

  let event: { eventType?: string; data?: { paymentKey?: string; orderId?: string; status?: string } };
  try {
    event = JSON.parse(rawBody);
  } catch {
    return fail("BAD_PAYLOAD", "잘못된 페이로드", 400);
  }

  const paymentKey = event.data?.paymentKey;
  const orderNo = event.data?.orderId;

  // 결제완료 이벤트만 처리. 그 외(취소/실패 등)는 어드민 흐름에서 별도 처리.
  if (!paymentKey || !orderNo) {
    return Response.json({ ok: true }); // 처리 대상 아님 — 재전송 막기 위해 200
  }

  try {
    // ② 웹훅 단독 신뢰 금지 → 토스 재조회 결과로만 확정
    const payment = await getTossPayment(paymentKey);
    if (payment.status === "DONE") {
      // ③ confirm과 동일 확정함수 (pg_tid 멱등)
      await finalizePaidOrder({
        orderNo,
        paymentKey: payment.paymentKey,
        amount: payment.totalAmount,
        method: payment.method,
        raw: payment,
      });
    }
  } catch (e) {
    console.error("[webhook] 처리 실패", orderNo, e);
    // 일시 오류면 토스가 재전송하도록 500
    return fail("WEBHOOK_PROCESS_FAILED", "웹훅 처리 실패", 500);
  }

  return Response.json({ ok: true });
}
