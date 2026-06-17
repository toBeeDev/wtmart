// POST /api/payments/confirm  — 결제 승인.
// 서버금액==토스금액 검증 → 토스 confirm → 한 트랜잭션 확정(재고차감+payment+order=paid).
// 재고 부족 시 롤백 + 토스 보상취소.
import type { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/shared/lib/prisma";
import { handle, ok, fail, requireUserId, HttpError } from "@/shared/lib/http";
import { confirmTossPayment, cancelTossPayment, type TossPayment } from "@/shared/lib/toss";
import { finalizePaidOrder } from "@/shared/lib/orderService";

const schema = z.object({
  paymentKey: z.string().min(1),
  orderId: z.string().min(1), // = order_no
  amount: z.number().int().positive(),
});

export async function POST(req: NextRequest) {
  return handle(async () => {
    const userId = await requireUserId();
    const { paymentKey, orderId, amount } = schema.parse(await req.json());

    // 주문 소유/금액 1차 검증 (위변조 차단)
    const order = await prisma.order.findFirst({ where: { orderNo: orderId, userId } });
    if (!order) throw new HttpError(404, "ORDER_NOT_FOUND", "주문을 찾을 수 없습니다.");
    if (order.status === "paid") return ok({ orderNo: order.orderNo, status: "paid" }); // 멱등
    if (order.status !== "pending") {
      throw new HttpError(409, "BAD_STATE", "결제할 수 없는 주문 상태입니다.");
    }
    if (order.totalAmount !== amount) {
      throw new HttpError(400, "AMOUNT_MISMATCH", "결제 금액이 주문 금액과 일치하지 않습니다.");
    }

    // 토스 승인 (외부). 성공하면 실제 결제가 일어난 상태.
    const tossPayment: TossPayment = await confirmTossPayment({ paymentKey, orderId, amount });

    // 확정 — 토스가 확정한 totalAmount를 권위값으로 사용
    try {
      await finalizePaidOrder({
        orderNo: order.orderNo,
        paymentKey: tossPayment.paymentKey,
        amount: tossPayment.totalAmount,
        method: tossPayment.method,
        raw: tossPayment,
      });
    } catch (e) {
      // 재고부족 등으로 확정 실패 → 이미 승인된 토스 결제를 보상 취소
      if (e instanceof HttpError && (e.code === "OUT_OF_STOCK" || e.status >= 500)) {
        try {
          await cancelTossPayment({
            paymentKey,
            cancelReason: "재고 부족으로 인한 자동 취소",
            idempotencyKey: `auto-cancel-${order.orderNo}`,
          });
        } catch (cancelErr) {
          console.error("[confirm] 보상취소 실패 — 수동확인 필요", order.orderNo, cancelErr);
        }
      }
      throw e;
    }

    return ok({ orderNo: order.orderNo, status: "paid" });
  });
}

// 잘못된 메서드 방어
export function GET() {
  return fail("METHOD_NOT_ALLOWED", "지원하지 않는 메서드입니다.", 405);
}
