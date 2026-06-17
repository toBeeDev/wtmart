// GET /api/admin/orders/[id]  — 주문 상세 (어드민)
import { prisma } from "@/shared/lib/prisma";
import { handle, ok, requireAdmin, HttpError } from "@/shared/lib/http";

export async function GET(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  return handle(async () => {
    await requireAdmin();
    const { id } = await ctx.params;
    const order = await prisma.order.findUnique({
      where: { id: BigInt(id) },
      include: { items: true, shipment: true, payments: true, refunds: true, user: true },
    });
    if (!order) throw new HttpError(404, "ORDER_NOT_FOUND", "주문을 찾을 수 없습니다.");
    return ok({ order });
  });
}
