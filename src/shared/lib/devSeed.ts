// 디자인 프리뷰/데모용 상품 — wtmart.co.kr 실데이터 크롤링으로 자동 생성 (crawl/gen-seed.mjs).
// SHOP_DEMO=1 일 때 DB 조회 실패 시 폴백으로 사용. 이미지는 public/products/ 에 동봉.
type DemoVariant = {
  id: number;
  optionName: string;
  extraPrice: number;
  soldout: boolean;
};
type DemoProduct = {
  id: number;
  name: string;
  category: string;
  summary: string | null;
  description: string;
  salePrice: number;
  listPrice: number | null;
  thumbnailUrl: string | null;
  colors?: string[]; // 색상 스와치(hex)
  storeUrl?: string | null; // 네이버 스토어 딥링크
  variants: DemoVariant[];
};

export const DEMO_PRODUCTS: DemoProduct[] = [
  {
    id: 52,
    name: "모토로라 생활무전기 T62 6대 + 6구 멀티충전기 풀세트",
    category: "생활용",
    summary: null,
    description:
      "게시물이 없습니다 상세정보 상품후기 0 상품문의 0 배송/교환/환불 안내 Q&A LIST WRITE 게시물이 없습니다 상세정보 상품후기 0 상품문의 0 배송/교환/환불 안내 PAYMENT INFO 고액결제의 경우 안전을 위해 카드사에서 확인전화를 드릴 수도 있습니다. 확인과정에서 도난 카드의 사용이나 타인 명의의 주문등 정상적인 주문이 아니라고 판단될 경우 임의로 주문을 보류 또는 취소할 수",
    salePrice: 550000,
    listPrice: null,
    thumbnailUrl: "/products/p52.jpg",
    storeUrl: null,
    variants: [{ id: 5201, optionName: "기본", extraPrice: 0, soldout: false }],
  },
  {
    id: 40,
    name: "모토로라 생활무전기 모토로라골드",
    category: "생활용",
    summary: null,
    description:
      "게시물이 없습니다 상세정보 상품후기 0 상품문의 0 배송/교환/환불 안내 Q&A LIST WRITE 게시물이 없습니다 상세정보 상품후기 0 상품문의 0 배송/교환/환불 안내 PAYMENT INFO 고액결제의 경우 안전을 위해 카드사에서 확인전화를 드릴 수도 있습니다. 확인과정에서 도난 카드의 사용이나 타인 명의의 주문등 정상적인 주문이 아니라고 판단될 경우 임의로 주문을 보류 또는 취소할 수",
    salePrice: 198000,
    listPrice: null,
    thumbnailUrl: "/products/p40.png",
    storeUrl: null,
    variants: [{ id: 4001, optionName: "기본", extraPrice: 0, soldout: false }],
  },
  {
    id: 27,
    name: "모토로라 생활무전기 T39D 블루",
    category: "생활용",
    summary: null,
    description:
      "게시물이 없습니다 상세정보 상품후기 0 상품문의 0 배송/교환/환불 안내 Q&A LIST WRITE 게시물이 없습니다 상세정보 상품후기 0 상품문의 0 배송/교환/환불 안내 PAYMENT INFO 고액결제의 경우 안전을 위해 카드사에서 확인전화를 드릴 수도 있습니다. 확인과정에서 도난 카드의 사용이나 타인 명의의 주문등 정상적인 주문이 아니라고 판단될 경우 임의로 주문을 보류 또는 취소할 수",
    salePrice: 169000,
    listPrice: null,
    thumbnailUrl: "/products/p27.jpg",
    storeUrl: null,
    variants: [{ id: 2701, optionName: "기본", extraPrice: 0, soldout: false }],
  },
  {
    id: 39,
    name: "모토로라 생활무전기 T39D 블랙",
    category: "생활용",
    summary: null,
    description:
      "게시물이 없습니다 상세정보 상품후기 0 상품문의 0 배송/교환/환불 안내 Q&A LIST WRITE 게시물이 없습니다 상세정보 상품후기 0 상품문의 0 배송/교환/환불 안내 PAYMENT INFO 고액결제의 경우 안전을 위해 카드사에서 확인전화를 드릴 수도 있습니다. 확인과정에서 도난 카드의 사용이나 타인 명의의 주문등 정상적인 주문이 아니라고 판단될 경우 임의로 주문을 보류 또는 취소할 수",
    salePrice: 169000,
    listPrice: null,
    thumbnailUrl: "/products/p39.jpg",
    storeUrl: null,
    variants: [{ id: 3901, optionName: "기본", extraPrice: 0, soldout: false }],
  },
  {
    id: 28,
    name: "모토로라 생활무전기 T82 2대 풀세트",
    category: "생활용",
    summary: null,
    description:
      "게시물이 없습니다 상세정보 상품후기 0 상품문의 0 배송/교환/환불 안내 Q&A LIST WRITE 게시물이 없습니다 상세정보 상품후기 0 상품문의 0 배송/교환/환불 안내 PAYMENT INFO 고액결제의 경우 안전을 위해 카드사에서 확인전화를 드릴 수도 있습니다. 확인과정에서 도난 카드의 사용이나 타인 명의의 주문등 정상적인 주문이 아니라고 판단될 경우 임의로 주문을 보류 또는 취소할 수",
    salePrice: 159000,
    listPrice: null,
    thumbnailUrl: "/products/p28.jpg",
    storeUrl: null,
    variants: [{ id: 2801, optionName: "기본", extraPrice: 0, soldout: false }],
  },
  {
    id: 33,
    name: "모토로라 생활무전기 T62 2대 풀세트 색상선택",
    category: "생활용",
    summary: null,
    description:
      "게시물이 없습니다 상세정보 상품후기 0 상품문의 0 배송/교환/환불 안내 Q&A LIST WRITE 게시물이 없습니다 상세정보 상품후기 0 상품문의 0 배송/교환/환불 안내 PAYMENT INFO 고액결제의 경우 안전을 위해 카드사에서 확인전화를 드릴 수도 있습니다. 확인과정에서 도난 카드의 사용이나 타인 명의의 주문등 정상적인 주문이 아니라고 판단될 경우 임의로 주문을 보류 또는 취소할 수",
    salePrice: 129000,
    listPrice: null,
    thumbnailUrl: "/products/p33.jpg",
    colors: ["#2b6cff", "#e5352b"],
    storeUrl: null,
    variants: [
      { id: 3301, optionName: "블루", extraPrice: 0, soldout: false },
      { id: 3302, optionName: "레드", extraPrice: 0, soldout: false },
    ],
  },
  {
    id: 44,
    name: "잘텍 생활무전기 JX220",
    category: "생활용",
    summary: null,
    description:
      "게시물이 없습니다 상세정보 상품후기 0 상품문의 0 배송/교환/환불 안내 Q&A LIST WRITE 게시물이 없습니다 상세정보 상품후기 0 상품문의 0 배송/교환/환불 안내 PAYMENT INFO 고액결제의 경우 안전을 위해 카드사에서 확인전화를 드릴 수도 있습니다. 확인과정에서 도난 카드의 사용이나 타인 명의의 주문등 정상적인 주문이 아니라고 판단될 경우 임의로 주문을 보류 또는 취소할 수",
    salePrice: 100000,
    listPrice: null,
    thumbnailUrl: "/products/p44.jpg",
    storeUrl: null,
    variants: [{ id: 4401, optionName: "기본", extraPrice: 0, soldout: false }],
  },
  {
    id: 38,
    name: "모토로라 업무용무전기 SL1M",
    category: "업무용",
    summary: null,
    description:
      "게시물이 없습니다 상세정보 상품후기 0 상품문의 0 배송/교환/환불 안내 Q&A LIST WRITE 게시물이 없습니다 상세정보 상품후기 0 상품문의 0 배송/교환/환불 안내 PAYMENT INFO 고액결제의 경우 안전을 위해 카드사에서 확인전화를 드릴 수도 있습니다. 확인과정에서 도난 카드의 사용이나 타인 명의의 주문등 정상적인 주문이 아니라고 판단될 경우 임의로 주문을 보류 또는 취소할 수",
    salePrice: 379000,
    listPrice: null,
    thumbnailUrl: "/products/p38.jpg",
    storeUrl: null,
    variants: [{ id: 3801, optionName: "기본", extraPrice: 0, soldout: false }],
  },
  {
    id: 37,
    name: "모토로라 업무용무전기 R2",
    category: "업무용",
    summary: null,
    description:
      "게시물이 없습니다 상세정보 상품후기 0 상품문의 0 배송/교환/환불 안내 Q&A LIST WRITE 게시물이 없습니다 상세정보 상품후기 0 상품문의 0 배송/교환/환불 안내 PAYMENT INFO 고액결제의 경우 안전을 위해 카드사에서 확인전화를 드릴 수도 있습니다. 확인과정에서 도난 카드의 사용이나 타인 명의의 주문등 정상적인 주문이 아니라고 판단될 경우 임의로 주문을 보류 또는 취소할 수",
    salePrice: 364000,
    listPrice: null,
    thumbnailUrl: "/products/p37.png",
    storeUrl: null,
    variants: [{ id: 3701, optionName: "기본", extraPrice: 0, soldout: false }],
  },
  {
    id: 36,
    name: "모토로라 업무용무전기 EVX-S24",
    category: "업무용",
    summary: null,
    description:
      "게시물이 없습니다 상세정보 상품후기 0 상품문의 0 배송/교환/환불 안내 Q&A LIST WRITE 게시물이 없습니다 상세정보 상품후기 0 상품문의 0 배송/교환/환불 안내 PAYMENT INFO 고액결제의 경우 안전을 위해 카드사에서 확인전화를 드릴 수도 있습니다. 확인과정에서 도난 카드의 사용이나 타인 명의의 주문등 정상적인 주문이 아니라고 판단될 경우 임의로 주문을 보류 또는 취소할 수",
    salePrice: 350000,
    listPrice: null,
    thumbnailUrl: "/products/p36.jpg",
    storeUrl: null,
    variants: [{ id: 3601, optionName: "기본", extraPrice: 0, soldout: false }],
  },
  {
    id: 32,
    name: "모토로라 디지털무전기 M34i",
    category: "업무용",
    summary: null,
    description:
      "게시물이 없습니다 상세정보 상품후기 0 상품문의 0 배송/교환/환불 안내 Q&A LIST WRITE 게시물이 없습니다 상세정보 상품후기 0 상품문의 0 배송/교환/환불 안내 PAYMENT INFO 고액결제의 경우 안전을 위해 카드사에서 확인전화를 드릴 수도 있습니다. 확인과정에서 도난 카드의 사용이나 타인 명의의 주문등 정상적인 주문이 아니라고 판단될 경우 임의로 주문을 보류 또는 취소할 수",
    salePrice: 249000,
    listPrice: null,
    thumbnailUrl: "/products/p32.jpg",
    storeUrl: null,
    variants: [{ id: 3201, optionName: "기본", extraPrice: 0, soldout: false }],
  },
  {
    id: 35,
    name: "무전기 이어마이크 JM-8000T 타입선택",
    category: "악세서리",
    summary: null,
    description:
      "게시물이 없습니다 상세정보 상품후기 0 상품문의 0 배송/교환/환불 안내 Q&A LIST WRITE 게시물이 없습니다 상세정보 상품후기 0 상품문의 0 배송/교환/환불 안내 PAYMENT INFO 고액결제의 경우 안전을 위해 카드사에서 확인전화를 드릴 수도 있습니다. 확인과정에서 도난 카드의 사용이나 타인 명의의 주문등 정상적인 주문이 아니라고 판단될 경우 임의로 주문을 보류 또는 취소할 수",
    salePrice: 7700,
    listPrice: null,
    thumbnailUrl: "/products/p35.jpg",
    storeUrl: null,
    variants: [{ id: 3501, optionName: "기본", extraPrice: 0, soldout: false }],
  },
  {
    id: 34,
    name: "무전기 이어마이크 KUSUNG-301 타입선택",
    category: "악세서리",
    summary: null,
    description:
      "게시물이 없습니다 상세정보 상품후기 0 상품문의 0 배송/교환/환불 안내 Q&A LIST WRITE 게시물이 없습니다 상세정보 상품후기 0 상품문의 0 배송/교환/환불 안내 PAYMENT INFO 고액결제의 경우 안전을 위해 카드사에서 확인전화를 드릴 수도 있습니다. 확인과정에서 도난 카드의 사용이나 타인 명의의 주문등 정상적인 주문이 아니라고 판단될 경우 임의로 주문을 보류 또는 취소할 수",
    salePrice: 7300,
    listPrice: null,
    thumbnailUrl: "/products/p34.jpg",
    storeUrl: null,
    variants: [{ id: 3401, optionName: "기본", extraPrice: 0, soldout: false }],
  },
  {
    id: 41,
    name: "모토로라 TLK-100 중고 풀세트",
    category: "중고",
    summary: null,
    description:
      "게시물이 없습니다 상세정보 상품후기 0 상품문의 0 배송/교환/환불 안내 Q&A LIST WRITE 게시물이 없습니다 상세정보 상품후기 0 상품문의 0 배송/교환/환불 안내 PAYMENT INFO 고액결제의 경우 안전을 위해 카드사에서 확인전화를 드릴 수도 있습니다. 확인과정에서 도난 카드의 사용이나 타인 명의의 주문등 정상적인 주문이 아니라고 판단될 경우 임의로 주문을 보류 또는 취소할 수",
    salePrice: 230000,
    listPrice: null,
    thumbnailUrl: "/products/p41.jpg",
    storeUrl: null,
    variants: [{ id: 4101, optionName: "기본", extraPrice: 0, soldout: false }],
  },
  {
    id: 47,
    name: "무전기렌탈 LTE무전기 전국망 무전기 대여",
    category: "렌탈",
    summary: null,
    description:
      "게시물이 없습니다 상세정보 상품후기 0 상품문의 0 배송/교환/환불 안내 Q&A LIST WRITE 게시물이 없습니다 상세정보 상품후기 0 상품문의 0 배송/교환/환불 안내 PAYMENT INFO 고액결제의 경우 안전을 위해 카드사에서 확인전화를 드릴 수도 있습니다. 확인과정에서 도난 카드의 사용이나 타인 명의의 주문등 정상적인 주문이 아니라고 판단될 경우 임의로 주문을 보류 또는 취소할 수",
    salePrice: 9900,
    listPrice: null,
    thumbnailUrl: "/products/p47.jpg",
    storeUrl: null,
    variants: [{ id: 4701, optionName: "기본", extraPrice: 0, soldout: false }],
  },
  {
    id: 46,
    name: "무전기렌탈 임대 대여 1일 1대 5,500원",
    category: "렌탈",
    summary: null,
    description:
      "게시물이 없습니다 상세정보 상품후기 0 상품문의 0 배송/교환/환불 안내 Q&A LIST WRITE 게시물이 없습니다 상세정보 상품후기 0 상품문의 0 배송/교환/환불 안내 PAYMENT INFO 고액결제의 경우 안전을 위해 카드사에서 확인전화를 드릴 수도 있습니다. 확인과정에서 도난 카드의 사용이나 타인 명의의 주문등 정상적인 주문이 아니라고 판단될 경우 임의로 주문을 보류 또는 취소할 수",
    salePrice: 5500,
    listPrice: null,
    thumbnailUrl: "/products/p46.jpg",
    storeUrl: null,
    variants: [
      {
        id: 4601,
        optionName: "모토로라 EVX-S24",
        extraPrice: 0,
        soldout: false,
      },
      { id: 4602, optionName: "모토로라 R2", extraPrice: 0, soldout: false },
      {
        id: 4603,
        optionName: "엑스라디오 XL-400",
        extraPrice: 0,
        soldout: false,
      },
      {
        id: 4604,
        optionName: "모토로라 GP3188",
        extraPrice: 0,
        soldout: false,
      },
    ],
  },
];

export function demoList(category?: string, sort?: string) {
  let list = DEMO_PRODUCTS.filter((p) => !category || p.category === category);
  if (sort === "price_asc")
    list = [...list].sort((a, b) => a.salePrice - b.salePrice);
  else if (sort === "price_desc")
    list = [...list].sort((a, b) => b.salePrice - a.salePrice);
  return list.map((p) => ({
    id: p.id,
    name: p.name,
    category: p.category,
    summary: p.summary,
    thumbnailUrl: p.thumbnailUrl,
    priceFrom: p.salePrice,
    listPrice: p.listPrice,
    colors: p.colors,
    soldout: p.variants.every((v) => v.soldout),
    storeUrl: p.storeUrl ?? null,
  }));
}

export function demoDetail(id: number | string) {
  const p = DEMO_PRODUCTS.find((x) => x.id === Number(id));
  if (!p) return null;
  return {
    id: p.id,
    name: p.name,
    category: p.category,
    summary: p.summary,
    description: p.description,
    salePrice: p.salePrice,
    listPrice: p.listPrice,
    thumbnailUrl: p.thumbnailUrl,
    storeUrl: p.storeUrl ?? null,
    variants: p.variants.map((v) => ({
      id: v.id,
      optionName: v.optionName,
      price: p.salePrice + v.extraPrice,
      extraPrice: v.extraPrice,
      soldout: v.soldout,
    })),
  };
}

export const SHOP_DEMO = process.env.SHOP_DEMO === "1";
