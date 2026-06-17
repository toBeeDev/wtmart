// GET /api/admin/orders?status=  — 주문 목록 (어드민)
import type { NextRequest } from "next/server";
import { prisma } from "@/shared/lib/prisma";
import { handle, ok, requireAdmin } from "@/shared/lib/http";

export async function GET(req: NextRequest) {
  return handle(async () => {
    await requireAdmin();
    const status = req.nextUrl.searchParams.get("status") ?? undefined;
    const orders = await prisma.order.findMany({
      where: status ? { status } : {},
      orderBy: { createdAt: "desc" },
      include: { items: true, shipment: true },
      take: 200,
    });
    const list = orders.map((o) => ({
      id: o.id,
      orderNo: o.orderNo,
      status: o.status,
      totalAmount: o.totalAmount,
      receiverName: o.receiverName,
      createdAt: o.createdAt,
      paidAt: o.paidAt,
      restockedAt: o.restockedAt,
      trackingNo: o.shipment?.trackingNo ?? null,
      itemCount: o.items.length,
    }));
    return ok({ orders: list });
  });
}
