export type CreateOrderItem = { variantId: number; qty: number };

export type CreateOrderRequest = {
  items: CreateOrderItem[];
  receiverName: string;
  receiverPhone: string;
  zipcode: string;
  address1: string;
  address2?: string;
  deliveryMsg?: string;
};

export type CreateOrderResponse = { orderNo: string; totalAmount: number };

export type ConfirmPaymentRequest = {
  paymentKey: string;
  orderId: string; // = order_no
  amount: number;
};

export type ShippingForm = {
  receiverName: string;
  receiverPhone: string;
  zipcode: string;
  address1: string;
  address2: string;
  deliveryMsg: string;
};
