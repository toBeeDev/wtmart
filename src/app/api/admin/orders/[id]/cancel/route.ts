// POST /api/admin/orders/[id]/cancel  — 출고 전 취소(토스취소+환불+재고 자동복원 → cancelled)
import type { NextRequest } from "next/server";
import { z } from "zod";
import { handle, ok, requireAdmin } from "@/shared/lib/http";
import { cancelBeforeShip } from "@/shared/lib/orderService";

const schema = z.object({ reason: z.string().min(1).default("관리자 취소") });

export async function POST(req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  return handle(async () => {
    await requireAdmin();
    const { id } = await ctx.params;
    const { reason } = schema.parse(await req.json().catch(() => ({})));
    await cancelBeforeShip(BigInt(id), reason);
    return ok({ ok: true });
  });
}
