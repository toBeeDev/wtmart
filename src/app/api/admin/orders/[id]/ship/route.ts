// POST /api/admin/orders/[id]/ship  — 송장 입력 → 출고(shipped)
import type { NextRequest } from "next/server";
import { z } from "zod";
import { handle, ok, requireAdmin } from "@/shared/lib/http";
import { shipOrder } from "@/shared/lib/orderService";

const schema = z.object({ courier: z.string().min(1), trackingNo: z.string().min(1) });

export async function POST(req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  return handle(async () => {
    await requireAdmin();
    const { id } = await ctx.params;
    const { courier, trackingNo } = schema.parse(await req.json());
    await shipOrder(BigInt(id), courier, trackingNo);
    return ok({ ok: true });
  });
}
