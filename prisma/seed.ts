// 시드: 샘플 상품/SKU + 어드민 계정 1개
// 실행: pnpm prisma db seed  (DATABASE_URL 필요)
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // ── 어드민 (이메일/비번은 운영 전 반드시 교체) ──
  const passwordHash = await bcrypt.hash("admin1234", 10);
  await prisma.adminUser.upsert({
    where: { email: "admin@wtmart.test" },
    update: {},
    create: { email: "admin@wtmart.test", passwordHash, name: "관리자" },
  });

  // ── 상품 + SKU ──
  const products: Array<{
    name: string;
    category: string;
    summary?: string;
    description?: string;
    salePrice: number;
    listPrice?: number;
    thumbnailUrl?: string;
    variants: Array<{ optionName: string; sku: string; stockQty: number; extraPrice?: number }>;
  }> = [
    {
      name: "WT-100 생활용 무전기",
      category: "생활용",
      summary: "근거리 캠핑·행사용 컴팩트 무전기",
      description: "충전식 / 16채널 / 최대 3km",
      salePrice: 39000,
      listPrice: 49000,
      thumbnailUrl: "/products/wt_100.png",
      variants: [
        { optionName: "색상: 블랙", sku: "WT100-BK", stockQty: 50 },
        { optionName: "색상: 옐로우", sku: "WT100-YL", stockQty: 30 },
      ],
    },
    {
      name: "WT-300 업무용 무전기",
      category: "업무용",
      summary: "건설·물류 현장용 고출력",
      description: "5W 출력 / IP54 방진방수 / 대용량 배터리",
      salePrice: 89000,
      listPrice: 109000,
      thumbnailUrl: "/products/wt_300.png",
      variants: [
        { optionName: "구성: 단품", sku: "WT300-1", stockQty: 40, extraPrice: 0 },
        { optionName: "구성: 2대 세트", sku: "WT300-2", stockQty: 20, extraPrice: 80000 },
      ],
    },
    {
      name: "LTE-X 전국망 무전기",
      category: "LTE",
      summary: "거리 제한 없는 LTE 기반 무전",
      description: "전국 어디서나 / 유심 포함 / GPS",
      salePrice: 159000,
      thumbnailUrl: "/products/lte_x.png",
      variants: [{ optionName: "기본", sku: "LTEX-1", stockQty: 15 }],
    },
    {
      name: "멀티 충전 거치대",
      category: "악세서리",
      summary: "6구 동시충전 거치대",
      salePrice: 29000,
      thumbnailUrl: "/products/charger_6.png",
      variants: [{ optionName: "기본", sku: "ACC-CHG6", stockQty: 0 }], // 품절 케이스
    },
  ];

  for (const p of products) {
    const { variants, ...data } = p;
    const product = await prisma.product.create({ data });
    for (const v of variants) {
      await prisma.productVariant.create({
        data: {
          productId: product.id,
          optionName: v.optionName,
          sku: v.sku,
          extraPrice: v.extraPrice ?? 0,
          stockQty: v.stockQty,
          status: v.stockQty > 0 ? "on_sale" : "soldout",
        },
      });
    }
  }

  console.log("✅ seed 완료");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
