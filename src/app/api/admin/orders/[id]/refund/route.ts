// POST /api/admin/orders/[id]/refund  — 출고 후 환불(토스취소+환불 → refunded). 재고 복원 안 함.
import type { NextRequest } from "next/server";
import { z } from "zod";
import { handle, ok, requireAdmin } from "@/shared/lib/http";
import { refundAfterShip } from "@/shared/lib/orderService";

const schema = z.object({ reason: z.string().min(1).default("관리자 환불") });

export async function POST(req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  return handle(async () => {
    await requireAdmin();
    const { id } = await ctx.params;
    const { reason } = schema.parse(await req.json().catch(() => ({})));
    await refundAfterShip(BigInt(id), reason);
    return ok({ ok: true });
  });
}
