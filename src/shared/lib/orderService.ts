// 주문/결제/환불 비즈니스 로직 (서버 전용). 라우트 핸들러는 이 함수들을 호출만 한다.
// 관통 원칙: 스냅샷 · 재고 단일컬럼 조건부 UPDATE · 서버 금액재계산 · status 일원화 · pg_tid 멱등 · 출고종속 복원.
import "server-only";
import { Prisma } from "@prisma/client";
import { prisma } from "./prisma";
import { HttpError } from "./http";
import { calcShippingFee } from "./shipping";
import { cancelTossPayment } from "./toss";

export const ORDER_STATUS = {
  PENDING: "pending",
  PAID: "paid",
  SHIPPED: "shipped",
  CONFIRMED: "confirmed",
  CANCELLED: "cancelled",
  REFUNDED: "refunded",
} as const;

export type OrderInput = {
  items: Array<{ variantId: number; qty: number }>;
  receiverName: string;
  receiverPhone: string;
  zipcode: string;
  address1: string;
  address2?: string;
  deliveryMsg?: string;
};

const KST_OFFSET_MS = 9 * 60 * 60 * 1000;

function todayYmdKst(now: Date): string {
  // order_no는 KST 기준 일자. (서버 TZ 무관하게 동작)
  const kst = new Date(now.getTime() + KST_OFFSET_MS);
  const y = kst.getUTCFullYear();
  const m = String(kst.getUTCMonth() + 1).padStart(2, "0");
  const d = String(kst.getUTCDate()).padStart(2, "0");
  return `${y}${m}${d}`;
}

function kstDayStart(now: Date): Date {
  const kst = new Date(now.getTime() + KST_OFFSET_MS);
  kst.setUTCHours(0, 0, 0, 0);
  return new Date(kst.getTime() - KST_OFFSET_MS);
}

/**
 * 1) 주문 생성(pending). 스냅샷 박제 + 서버 금액계산. 재고는 아직 건드리지 않는다.
 * order_no = YYYYMMDD-NNNNNN (KST 일별 시퀀스). 동시성 충돌 시 재시도.
 */
export async function createPendingOrder(userId: bigint, input: OrderInput) {
  if (!input.items?.length) throw new HttpError(400, "EMPTY_ITEMS", "주문 상품이 없습니다.");

  // 옵션(SKU) 로드 + 판매가능 검증 + 스냅샷 계산
  const variantIds = input.items.map((i) => BigInt(i.variantId));
  const variants = await prisma.productVariant.findMany({
    where: { id: { in: variantIds } },
    include: { product: true },
  });
  const variantMap = new Map(variants.map((v) => [v.id.toString(), v]));

  const lineItems = input.items.map((i) => {
    const v = variantMap.get(String(i.variantId));
    if (!v) throw new HttpError(404, "VARIANT_NOT_FOUND", "존재하지 않는 옵션입니다.");
    if (v.status !== "on_sale" || v.product.status !== "on_sale") {
      throw new HttpError(409, "NOT_ON_SALE", `판매 중이 아닌 상품입니다: ${v.product.name}`);
    }
    if (i.qty <= 0) throw new HttpError(400, "BAD_QTY", "수량이 올바르지 않습니다.");
    const unitPrice = v.product.salePrice + v.extraPrice; // ★ 스냅샷 단가
    return {
      variantId: v.id,
      productName: v.product.name,
      optionName: v.optionName,
      unitPrice,
      qty: i.qty,
      subtotal: unitPrice * i.qty,
    };
  });

  const itemsAmount = lineItems.reduce((s, li) => s + li.subtotal, 0);
  const shippingFee = calcShippingFee(itemsAmount);
  const totalAmount = itemsAmount + shippingFee;

  const now = new Date();
  const ymd = todayYmdKst(now);
  const dayStart = kstDayStart(now);

  // order_no 시퀀스 충돌 재시도
  for (let attempt = 0; attempt < 5; attempt++) {
    const seq = (await prisma.order.count({ where: { createdAt: { gte: dayStart } } })) + 1 + attempt;
    const orderNo = `${ymd}-${String(seq).padStart(6, "0")}`;
    try {
      const order = await prisma.order.create({
        data: {
          orderNo,
          userId,
          status: ORDER_STATUS.PENDING,
          itemsAmount,
          shippingFee,
          totalAmount,
          receiverName: input.receiverName,
          receiverPhone: input.receiverPhone,
          zipcode: input.zipcode,
          address1: input.address1,
          address2: input.address2 ?? null,
          deliveryMsg: input.deliveryMsg ?? null,
          items: { create: lineItems },
        },
      });
      return { orderNo: order.orderNo, totalAmount: order.totalAmount };
    } catch (e) {
      if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002") continue; // order_no 충돌 → 재시도
      throw e;
    }
  }
  throw new HttpError(500, "ORDER_NO_CONFLICT", "주문번호 생성에 실패했습니다. 다시 시도해 주세요.");
}

type FinalizeArgs = {
  orderNo: string;
  paymentKey: string; // 토스 paymentKey = pg_tid (멱등 키)
  amount: number; // 토스가 확정한 금액
  method?: string;
  raw?: unknown;
};

/**
 * 2) 결제 확정 — confirm/webhook 공용. pg_tid UNIQUE에 의존한 멱등.
 *    한 트랜잭션: payment(paid) + 재고 조건부 차감 + order=paid.
 *    재고 부족 시 throw → 트랜잭션 롤백. (토스 보상취소는 confirm 라우트가 담당)
 */
export async function finalizePaidOrder(args: FinalizeArgs): Promise<{ alreadyProcessed: boolean }> {
  try {
    return await prisma.$transaction(async (tx) => {
      const order = await tx.order.findUnique({
        where: { orderNo: args.orderNo },
        include: { items: true },
      });
      if (!order) throw new HttpError(404, "ORDER_NOT_FOUND", "주문을 찾을 수 없습니다.");

      // 멱등: 동일 pg_tid가 이미 있으면 처리 완료된 것
      const existing = await tx.payment.findUnique({ where: { pgTid: args.paymentKey } });
      if (existing) return { alreadyProcessed: true };

      // 이미 결제 확정된 주문(다른 경로로 처리됨)
      if (order.status !== ORDER_STATUS.PENDING) return { alreadyProcessed: true };

      // ★ 서버 금액 == 토스 금액 (위변조 차단)
      if (order.totalAmount !== args.amount) {
        throw new HttpError(400, "AMOUNT_MISMATCH", "결제 금액이 주문 금액과 일치하지 않습니다.");
      }

      // ★ 재고 조건부 차감 (락 없이 동시성 안전). 하나라도 실패하면 전체 롤백.
      for (const item of order.items) {
        const res = await tx.productVariant.updateMany({
          where: { id: item.variantId, stockQty: { gte: item.qty } },
          data: { stockQty: { decrement: item.qty } },
        });
        if (res.count === 0) {
          throw new HttpError(409, "OUT_OF_STOCK", `재고가 부족합니다: ${item.productName}`);
        }
      }

      await tx.payment.create({
        data: {
          orderId: order.id,
          pgTid: args.paymentKey,
          method: args.method,
          amount: args.amount,
          status: "paid",
          approvedAt: new Date(),
          rawResponse: (args.raw ?? undefined) as Prisma.InputJsonValue | undefined,
        },
      });

      await tx.order.update({
        where: { id: order.id },
        data: { status: ORDER_STATUS.PAID, paidAt: new Date() },
      });

      return { alreadyProcessed: false };
    });
  } catch (e) {
    // pg_tid 동시 INSERT 경합 → 이미 처리됨으로 간주(멱등)
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002") {
      return { alreadyProcessed: true };
    }
    throw e;
  }
}

/** 3) 송장 입력 → 출고. paid → shipped. */
export async function shipOrder(orderId: bigint, courier: string, trackingNo: string) {
  return prisma.$transaction(async (tx) => {
    const order = await tx.order.findUnique({ where: { id: orderId } });
    if (!order) throw new HttpError(404, "ORDER_NOT_FOUND", "주문을 찾을 수 없습니다.");
    if (order.status !== ORDER_STATUS.PAID) {
      throw new HttpError(409, "BAD_STATE", "결제완료 상태에서만 출고할 수 있습니다.");
    }
    await tx.shipment.upsert({
      where: { orderId },
      update: { courier, trackingNo, shippedAt: new Date() },
      create: { orderId, courier, trackingNo, shippedAt: new Date() },
    });
    await tx.order.update({ where: { id: orderId }, data: { status: ORDER_STATUS.SHIPPED } });
  });
}

/** 출고 전/후 공통: 결제건 + 환불행 처리. 토스 취소(외부)는 트랜잭션 밖에서 먼저 수행. */
async function loadPaidPayment(orderId: bigint) {
  const payment = await prisma.payment.findFirst({
    where: { orderId, status: "paid" },
    orderBy: { id: "desc" },
  });
  if (!payment) throw new HttpError(409, "NO_PAYMENT", "환불 가능한 결제건이 없습니다.");
  return payment;
}

/**
 * 4) 출고 전 취소 — paid → cancelled. 토스 취소 + 환불(done) + 재고 자동 복원 (한 흐름).
 */
export async function cancelBeforeShip(orderId: bigint, reason: string) {
  const order = await prisma.order.findUnique({ where: { id: orderId }, include: { items: true } });
  if (!order) throw new HttpError(404, "ORDER_NOT_FOUND", "주문을 찾을 수 없습니다.");
  if (order.status !== ORDER_STATUS.PAID) {
    throw new HttpError(409, "BAD_STATE", "출고 전(결제완료) 주문만 취소할 수 있습니다.");
  }
  const payment = await loadPaidPayment(orderId);

  // 외부 토스 취소 먼저 (실패 시 DB 변경 없이 중단)
  const canceled = await cancelTossPayment({
    paymentKey: payment.pgTid,
    cancelReason: reason,
    idempotencyKey: `cancel-${order.orderNo}`,
  });

  await prisma.$transaction(async (tx) => {
    await tx.refund.create({
      data: {
        orderId,
        paymentId: payment.id,
        amount: order.totalAmount,
        reason,
        status: "done",
        pgCancelTid: canceled.paymentKey,
        processedAt: new Date(),
      },
    });
    await tx.payment.update({ where: { id: payment.id }, data: { status: "cancelled" } });
    // ★ 출고 전이므로 재고 자동 복원
    for (const item of order.items) {
      await tx.productVariant.update({
        where: { id: item.variantId },
        data: { stockQty: { increment: item.qty } },
      });
    }
    await tx.order.update({ where: { id: orderId }, data: { status: ORDER_STATUS.CANCELLED } });
  });
}

/**
 * 5) 출고 후 환불 — shipped/confirmed → refunded. 토스 취소 + 환불(done). 재고는 복원하지 않음.
 */
export async function refundAfterShip(orderId: bigint, reason: string) {
  const order = await prisma.order.findUnique({ where: { id: orderId } });
  if (!order) throw new HttpError(404, "ORDER_NOT_FOUND", "주문을 찾을 수 없습니다.");
  if (order.status !== ORDER_STATUS.SHIPPED && order.status !== ORDER_STATUS.CONFIRMED) {
    throw new HttpError(409, "BAD_STATE", "출고 후(배송중/구매확정) 주문만 환불할 수 있습니다.");
  }
  const payment = await loadPaidPayment(orderId);

  const canceled = await cancelTossPayment({
    paymentKey: payment.pgTid,
    cancelReason: reason,
    idempotencyKey: `refund-${order.orderNo}`,
  });

  await prisma.$transaction(async (tx) => {
    await tx.refund.create({
      data: {
        orderId,
        paymentId: payment.id,
        amount: order.totalAmount,
        reason,
        status: "done",
        pgCancelTid: canceled.paymentKey,
        processedAt: new Date(),
      },
    });
    await tx.payment.update({ where: { id: payment.id }, data: { status: "cancelled" } });
    // ★ 재고 복원 안 함 — 반품입고 확인(restockReturned) 때 복원
    await tx.order.update({ where: { id: orderId }, data: { status: ORDER_STATUS.REFUNDED } });
  });
}

/**
 * 6) 반품입고 확인 — 출고 후 환불건의 재고를 비로소 복원. restockedAt으로 1회만(유령재고 차단).
 */
export async function restockReturned(orderId: bigint) {
  return prisma.$transaction(async (tx) => {
    const order = await tx.order.findUnique({ where: { id: orderId }, include: { items: true } });
    if (!order) throw new HttpError(404, "ORDER_NOT_FOUND", "주문을 찾을 수 없습니다.");
    if (order.status !== ORDER_STATUS.REFUNDED) {
      throw new HttpError(409, "BAD_STATE", "환불된 주문만 반품입고 처리할 수 있습니다.");
    }
    if (order.restockedAt) {
      throw new HttpError(409, "ALREADY_RESTOCKED", "이미 반품입고 처리된 주문입니다.");
    }
    for (const item of order.items) {
      await tx.productVariant.update({
        where: { id: item.variantId },
        data: { stockQty: { increment: item.qty } },
      });
    }
    await tx.order.update({ where: { id: orderId }, data: { restockedAt: new Date() } });
  });
}
