// 디자인 프리뷰/데모용 상품. SHOP_DEMO=1 일 때 DB 조회 실패 시 폴백으로만 사용.
// 실제 이미지는 public/products/ 에 파일명 맞춰 넣으면 자동 연결(없으면 SVG 플레이스홀더).
type DemoVariant = { id: number; optionName: string; extraPrice: number; soldout: boolean };
type DemoProduct = {
  id: number;
  name: string;
  category: string;
  summary: string;
  description: string;
  salePrice: number;
  listPrice: number | null;
  thumbnailUrl: string | null;
  colors?: string[]; // 색상 스와치(hex)
  variants: DemoVariant[];
};

export const DEMO_PRODUCTS: DemoProduct[] = [
  {
    id: 1, name: "모토로라 생활무전기 T82 2대 풀세트", category: "생활용",
    summary: "모토로라 스테디셀러! 생활무전기 T82", description: "충전식 · 16채널 · 최대 10km · 2대 풀세트 구성",
    salePrice: 159000, listPrice: null, thumbnailUrl: "/products/t82_set.jpg",
    colors: ["#1a1a1a", "#ff5a2c"],
    variants: [{ id: 11, optionName: "블랙/오렌지 2대", extraPrice: 0, soldout: false }],
  },
  {
    id: 2, name: "모토로라 생활무전기 T62 2대 풀세트 색상선택", category: "생활용",
    summary: "컬러로 고르는 2대 풀세트", description: "충전식 · 8채널 · 최대 8km · 색상 선택",
    salePrice: 129000, listPrice: null, thumbnailUrl: "/products/t62_set.jpg",
    colors: ["#2b6cff", "#e5352b"],
    variants: [
      { id: 21, optionName: "색상: 블루 2대", extraPrice: 0, soldout: false },
      { id: 22, optionName: "색상: 레드 2대", extraPrice: 0, soldout: false },
    ],
  },
  {
    id: 3, name: "모토로라 생활무전기 T39D 블루", category: "생활용",
    summary: "감성 컬러 컴팩트 무전기", description: "블루투스 · USB-C 충전 · IP54 방수",
    salePrice: 149000, listPrice: 169000, thumbnailUrl: "/products/t39d_blue.jpg",
    colors: ["#2b6cff"],
    variants: [{ id: 31, optionName: "블루", extraPrice: 0, soldout: false }],
  },
  {
    id: 4, name: "모토로라 생활무전기 T39D 블랙", category: "생활용",
    summary: "어디에나 어울리는 블랙", description: "블루투스 · USB-C 충전 · IP54 방수",
    salePrice: 169000, listPrice: null, thumbnailUrl: null,
    colors: ["#1a1a1a"],
    variants: [{ id: 41, optionName: "블랙", extraPrice: 0, soldout: false }],
  },
  {
    id: 5, name: "모토로라 솔루션 무전기 T48 옐로우", category: "생활용",
    summary: "아웃도어용 비비드 옐로우", description: "방진방수 · 손전등 내장 · 롱레인지",
    salePrice: 99000, listPrice: 119000, thumbnailUrl: null,
    colors: ["#ffb400"],
    variants: [{ id: 51, optionName: "옐로우", extraPrice: 0, soldout: false }],
  },
  {
    id: 6, name: "모토로라 디지털무전기 M34i", category: "업무용",
    summary: "현장용 디지털 업무 무전기", description: "5W 고출력 · 디지털/아날로그 겸용 · 대용량 배터리",
    salePrice: 219000, listPrice: null, thumbnailUrl: null,
    colors: ["#1a1a1a"],
    variants: [{ id: 61, optionName: "단품", extraPrice: 0, soldout: false }, { id: 62, optionName: "2대 세트", extraPrice: 200000, soldout: false }],
  },
  {
    id: 7, name: "모토로라 업무용 무전기 XiR P3688", category: "업무용",
    summary: "내구성 좋은 비즈니스 무전기", description: "IP54 · 16채널 · 산업현장 최적화",
    salePrice: 179000, listPrice: null, thumbnailUrl: null,
    colors: ["#1a1a1a"],
    variants: [{ id: 71, optionName: "단품", extraPrice: 0, soldout: false }],
  },
  {
    id: 8, name: "LTE-X 전국망 무전기", category: "LTE",
    summary: "거리 제한 없는 LTE 기반 무전", description: "전국 어디서나 · 유심 포함 · GPS 내장",
    salePrice: 159000, listPrice: null, thumbnailUrl: null,
    colors: ["#1a1a1a"],
    variants: [{ id: 81, optionName: "기본", extraPrice: 0, soldout: false }],
  },
  {
    id: 9, name: "LTE-Z 라이트", category: "LTE",
    summary: "가벼운 LTE 무전 입문기", description: "전국망 · 컴팩트 바디 · 1일 대기",
    salePrice: 119000, listPrice: 139000, thumbnailUrl: null,
    colors: ["#2b6cff"],
    variants: [{ id: 91, optionName: "기본", extraPrice: 0, soldout: false }],
  },
  {
    id: 10, name: "무전기 이어마이크 KUSUNG-301 (경호형)", category: "악세서리",
    summary: "경호형 이어튜브 이어마이크", description: "이어튜브 포함 · 핸즈프리 · 타입 선택",
    salePrice: 7300, listPrice: null, thumbnailUrl: null,
    variants: [{ id: 101, optionName: "타입 선택", extraPrice: 0, soldout: false }],
  },
  {
    id: 11, name: "무전기 이어마이크 JM-8000T", category: "악세서리",
    summary: "JEIL 이어튜브 & 마이크", description: "경호용 이어피스 · 노이즈 캔슬 · 타입 선택",
    salePrice: 7700, listPrice: null, thumbnailUrl: null,
    variants: [{ id: 111, optionName: "타입 선택", extraPrice: 0, soldout: false }],
  },
  {
    id: 12, name: "멀티 충전 거치대 (6구)", category: "악세서리",
    summary: "6대 동시충전 거치대", description: "6대 동시충전 · 과충전 방지",
    salePrice: 29000, listPrice: null, thumbnailUrl: null,
    variants: [{ id: 121, optionName: "기본", extraPrice: 0, soldout: false }],
  },
];

export function demoList(category?: string, sort?: string) {
  let list = DEMO_PRODUCTS.filter((p) => !category || p.category === category);
  if (sort === "price_asc") list = [...list].sort((a, b) => a.salePrice - b.salePrice);
  else if (sort === "price_desc") list = [...list].sort((a, b) => b.salePrice - a.salePrice);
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
