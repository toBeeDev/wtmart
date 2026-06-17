// GET  /api/admin/products  — 전체 상품(숨김 포함) + 옵션
// POST /api/admin/products  — 상품 생성(+옵션)
import type { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/shared/lib/prisma";
import { handle, ok, requireAdmin } from "@/shared/lib/http";

export async function GET() {
  return handle(async () => {
    await requireAdmin();
    const products = await prisma.product.findMany({
      orderBy: { createdAt: "desc" },
      include: { variants: { orderBy: { id: "asc" } } },
    });
    return ok({ products });
  });
}

const createSchema = z.object({
  name: z.string().min(1),
  category: z.string().min(1),
  summary: z.string().optional(),
  description: z.string().optional(),
  salePrice: z.number().int().min(0),
  listPrice: z.number().int().min(0).nullable().optional(),
  thumbnailUrl: z.string().optional(),
  status: z.enum(["on_sale", "hidden"]).default("on_sale"),
  variants: z
    .array(
      z.object({
        optionName: z.string().min(1),
        sku: z.string().min(1),
        extraPrice: z.number().int().default(0),
        stockQty: z.number().int().min(0).default(0),
        status: z.enum(["on_sale", "soldout"]).default("on_sale"),
      }),
    )
    .min(1, "옵션을 1개 이상 등록해 주세요."),
});

export async function POST(req: NextRequest) {
  return handle(async () => {
    await requireAdmin();
    const body = createSchema.parse(await req.json());
    const { variants, ...data } = body;
    const product = await prisma.product.create({
      data: { ...data, variants: { create: variants } },
      include: { variants: true },
    });
    return ok({ product }, { status: 201 });
  });
}
