// GET /api/orders/[orderNo]  — 내 주문 상세 (항상 user_id 스코프)
import { prisma } from "@/shared/lib/prisma";
import { handle, ok, requireUserId, HttpError } from "@/shared/lib/http";

export async function GET(_req: Request, ctx: { params: Promise<{ orderNo: string }> }) {
  return handle(async () => {
    const userId = await requireUserId();
    const { orderNo } = await ctx.params;

    const order = await prisma.order.findFirst({
      where: { orderNo, userId }, // ★ 타인 주문 접근 차단
      include: { items: true, shipment: true, payments: true },
    });
    if (!order) throw new HttpError(404, "ORDER_NOT_FOUND", "주문을 찾을 수 없습니다.");

    return ok({
      orderNo: order.orderNo,
      status: order.status,
      itemsAmount: order.itemsAmount,
      shippingFee: order.shippingFee,
      totalAmount: order.totalAmount,
      createdAt: order.createdAt,
      paidAt: order.paidAt,
      receiver: {
        name: order.receiverName,
        phone: order.receiverPhone,
        zipcode: order.zipcode,
        address1: order.address1,
        address2: order.address2,
        deliveryMsg: order.deliveryMsg,
      },
      items: order.items.map((i) => ({
        productName: i.productName,
        optionName: i.optionName,
        unitPrice: i.unitPrice,
        qty: i.qty,
        subtotal: i.subtotal,
      })),
      shipment: order.shipment
        ? { courier: order.shipment.courier, trackingNo: order.shipment.trackingNo, shippedAt: order.shipment.shippedAt }
        : null,
    });
  });
}
