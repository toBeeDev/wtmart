// 상품 도메인 타입 (API 응답 형태)
export type ProductListItem = {
  id: number;
  name: string;
  category: string;
  summary: string | null;
  thumbnailUrl: string | null;
  priceFrom: number;
  listPrice: number | null;
  colors?: string[]; // 색상 스와치(hex)
  soldout: boolean;
};

export type ProductVariantDetail = {
  id: number;
  optionName: string;
  price: number;
  extraPrice: number;
  soldout: boolean;
};

export type ProductDetail = {
  id: number;
  name: string;
  category: string;
  summary: string | null;
  description: string | null;
  salePrice: number;
  listPrice: number | null;
  thumbnailUrl: string | null;
  variants: ProductVariantDetail[];
};

export type ProductSort = "latest" | "price_asc" | "price_desc";

export const CATEGORIES = ["생활용", "업무용", "LTE", "악세서리"] as const;
