export type AdminVariant = {
  id: number;
  optionName: string;
  sku: string;
  extraPrice: number;
  stockQty: number;
  status: "on_sale" | "soldout";
};

export type AdminProduct = {
  id: number;
  name: string;
  category: string;
  summary: string | null;
  description: string | null;
  salePrice: number;
  listPrice: number | null;
  thumbnailUrl: string | null;
  status: "on_sale" | "hidden";
  variants: AdminVariant[];
};

export type AdminOrderListItem = {
  id: number;
  orderNo: string;
  status: string;
  totalAmount: number;
  receiverName: string;
  createdAt: string;
  paidAt: string | null;
  restockedAt: string | null;
  trackingNo: string | null;
  itemCount: number;
};

export type CreateProductInput = {
  name: string;
  category: string;
  summary?: string;
  description?: string;
  salePrice: number;
  listPrice?: number | null;
  thumbnailUrl?: string;
  status?: "on_sale" | "hidden";
  variants: Array<{ optionName: string; sku: string; extraPrice: number; stockQty: number }>;
};
