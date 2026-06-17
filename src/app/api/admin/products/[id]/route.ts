// PATCH /api/admin/products/[id]  — 상품 수정(옵션 추가 포함)
import type { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/shared/lib/prisma";
import { handle, ok, requireAdmin } from "@/shared/lib/http";

const patchSchema = z.object({
  name: z.string().min(1).optional(),
  category: z.string().min(1).optional(),
  summary: z.string().nullable().optional(),
  description: z.string().nullable().optional(),
  salePrice: z.number().int().min(0).optional(),
  listPrice: z.number().int().min(0).nullable().optional(),
  thumbnailUrl: z.string().nullable().optional(),
  status: z.enum(["on_sale", "hidden"]).optional(),
  // 신규 옵션 추가
  newVariants: z
    .array(
      z.object({
        optionName: z.string().min(1),
        sku: z.string().min(1),
        extraPrice: z.number().int().default(0),
        stockQty: z.number().int().min(0).default(0),
      }),
    )
    .optional(),
});

export async function PATCH(req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  return handle(async () => {
    await requireAdmin();
    const { id } = await ctx.params;
    const { newVariants, ...fields } = patchSchema.parse(await req.json());

    const product = await prisma.product.update({
      where: { id: BigInt(id) },
      data: {
        ...fields,
        ...(newVariants?.length ? { variants: { create: newVariants } } : {}),
      },
      include: { variants: { orderBy: { id: "asc" } } },
    });
    return ok({ product });
  });
}
