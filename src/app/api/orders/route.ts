// POST /api/orders  — 주문 생성(pending). GET /api/orders — 내 주문 목록.
import type { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/shared/lib/prisma";
import { handle, ok, requireUserId } from "@/shared/lib/http";
import { createPendingOrder } from "@/shared/lib/orderService";

const orderSchema = z.object({
  items: z
    .array(z.object({ variantId: z.number().int().positive(), qty: z.number().int().positive() }))
    .min(1, "주문 상품이 없습니다."),
  receiverName: z.string().min(1, "받는 분 이름을 입력해 주세요."),
  receiverPhone: z.string().min(1, "연락처를 입력해 주세요."),
  zipcode: z.string().min(1, "우편번호를 입력해 주세요."),
  address1: z.string().min(1, "주소를 입력해 주세요."),
  address2: z.string().optional(),
  deliveryMsg: z.string().max(200).optional(),
});

export async function POST(req: NextRequest) {
  return handle(async () => {
    const userId = await requireUserId(); // ★ 세션에서만 취득
    const body = orderSchema.parse(await req.json());
    const result = await createPendingOrder(userId, body);
    return ok(result, { status: 201 });
  });
}

export async function GET() {
  return handle(async () => {
    const userId = await requireUserId();
    // ★ 항상 user_id 스코프
    const orders = await prisma.order.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      include: { items: true },
    });
    const list = orders.map((o) => ({
      orderNo: o.orderNo,
      status: o.status,
      totalAmount: o.totalAmount,
      createdAt: o.createdAt,
      itemSummary:
        o.items.length === 0
          ? ""
          : o.items.length === 1
            ? o.items[0].productName
            : `${o.items[0].productName} 외 ${o.items.length - 1}건`,
    }));
    return ok({ orders: list });
  });
}
