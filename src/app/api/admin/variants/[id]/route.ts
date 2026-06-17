// PATCH /api/admin/variants/[id]  — 옵션(SKU) 재고/상태/가격 조정
import type { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/shared/lib/prisma";
import { handle, ok, requireAdmin } from "@/shared/lib/http";

const schema = z.object({
  optionName: z.string().min(1).optional(),
  extraPrice: z.number().int().optional(),
  stockQty: z.number().int().min(0).optional(), // 절대값으로 세팅 (재고 조정)
  status: z.enum(["on_sale", "soldout"]).optional(),
});

export async function PATCH(req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  return handle(async () => {
    await requireAdmin();
    const { id } = await ctx.params;
    const data = schema.parse(await req.json());
    const variant = await prisma.productVariant.update({ where: { id: BigInt(id) }, data });
    return ok({ variant });
  });
}
