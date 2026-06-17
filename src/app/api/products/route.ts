// GET /api/products?category=&sort=  — 판매중 상품 목록 (공개)
import type { NextRequest } from "next/server";
import { prisma } from "@/shared/lib/prisma";
import { handle, ok } from "@/shared/lib/http";
import { SHOP_DEMO, demoList } from "@/shared/lib/devSeed";

export async function GET(req: NextRequest) {
  return handle(async () => {
    const { searchParams } = req.nextUrl;
    const category = searchParams.get("category") ?? undefined;
    const sort = searchParams.get("sort") ?? "latest"; // latest | price_asc | price_desc

    // 디자인 프리뷰용: DB 미연결 시 데모 데이터 (SHOP_DEMO=1)
    if (SHOP_DEMO) {
      try {
        await prisma.$queryRaw`SELECT 1`;
      } catch {
        return ok({ products: demoList(category, sort) });
      }
    }

    const orderBy =
      sort === "price_asc"
        ? { salePrice: "asc" as const }
        : sort === "price_desc"
          ? { salePrice: "desc" as const }
          : { createdAt: "desc" as const };

    const products = await prisma.product.findMany({
      where: { status: "on_sale", ...(category ? { category } : {}) },
      orderBy,
      include: { variants: { select: { extraPrice: true, stockQty: true, status: true } } },
    });

    const list = products.map((p) => {
      const onSaleVariants = p.variants.filter((v) => v.status === "on_sale");
      const minExtra = onSaleVariants.length
        ? Math.min(...onSaleVariants.map((v) => v.extraPrice))
        : 0;
      const soldout = p.variants.every((v) => v.status === "soldout" || v.stockQty <= 0);
      return {
        id: p.id,
        name: p.name,
        category: p.category,
        summary: p.summary,
        thumbnailUrl: p.thumbnailUrl,
        priceFrom: p.salePrice + minExtra,
        listPrice: p.listPrice,
        soldout,
      };
    });

    return ok({ products: list });
  });
}
