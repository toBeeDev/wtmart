export type OrderListItem = {
  orderNo: string;
  status: string;
  totalAmount: number;
  createdAt: string;
  itemSummary: string;
};

export type OrderDetailItem = {
  productName: string;
  optionName: string;
  unitPrice: number;
  qty: number;
  subtotal: number;
};

export type OrderDetail = {
  orderNo: string;
  status: string;
  itemsAmount: number;
  shippingFee: number;
  totalAmount: number;
  createdAt: string;
  paidAt: string | null;
  receiver: {
    name: string;
    phone: string;
    zipcode: string;
    address1: string;
    address2: string | null;
    deliveryMsg: string | null;
  };
  items: OrderDetailItem[];
  shipment: { courier: string | null; trackingNo: string | null; shippedAt: string | null } | null;
};
