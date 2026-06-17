// GET /api/products/[id]  — 상품 상세 + 옵션(SKU) (공개)
import { prisma } from "@/shared/lib/prisma";
import { handle, ok, HttpError } from "@/shared/lib/http";
import { SHOP_DEMO, demoDetail } from "@/shared/lib/devSeed";

export async function GET(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  return handle(async () => {
    const { id } = await ctx.params;

    // 디자인 프리뷰용: DB 미연결 시 데모 데이터 (SHOP_DEMO=1)
    if (SHOP_DEMO) {
      try {
        await prisma.$queryRaw`SELECT 1`;
      } catch {
        const demo = demoDetail(id);
        if (!demo) throw new HttpError(404, "PRODUCT_NOT_FOUND", "상품을 찾을 수 없습니다.");
        return ok(demo);
      }
    }

    const product = await prisma.product.findUnique({
      where: { id: BigInt(id) },
      include: {
        variants: {
          orderBy: { id: "asc" },
          select: {
            id: true,
            optionName: true,
            extraPrice: true,
            stockQty: true,
            status: true,
          },
        },
      },
    });
    if (!product || product.status !== "on_sale") {
      throw new HttpError(404, "PRODUCT_NOT_FOUND", "상품을 찾을 수 없습니다.");
    }
    return ok({
      id: product.id,
      name: product.name,
      category: product.category,
      summary: product.summary,
      description: product.description,
      salePrice: product.salePrice,
      listPrice: product.listPrice,
      thumbnailUrl: product.thumbnailUrl,
      variants: product.variants.map((v) => ({
        id: v.id,
        optionName: v.optionName,
        // 옵션 최종가 = 기본 판매가 + 추가금
        price: product.salePrice + v.extraPrice,
        extraPrice: v.extraPrice,
        soldout: v.status === "soldout" || v.stockQty <= 0,
      })),
    });
  });
}
