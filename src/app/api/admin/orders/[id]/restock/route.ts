// POST /api/admin/orders/[id]/restock  — 반품입고 확인 → 재고 복원(1회만, 유령재고 차단)
import { handle, ok, requireAdmin } from "@/shared/lib/http";
import { restockReturned } from "@/shared/lib/orderService";

export async function POST(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  return handle(async () => {
    await requireAdmin();
    const { id } = await ctx.params;
    await restockReturned(BigInt(id));
    return ok({ ok: true });
  });
}
