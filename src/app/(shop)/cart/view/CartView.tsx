"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCartStore, cartItemsAmount } from "@/shared/stores/cartStore";
import { calcShippingFee, FREE_SHIPPING_THRESHOLD } from "@/shared/lib/shipping";
import { ProductThumb } from "@/shared/components/ProductThumb";
import { formatKRW } from "@/shared/lib/format";

export function CartView() {
  const router = useRouter();
  const hasHydrated = useCartStore((s) => s._hasHydrated);
  const items = useCartStore((s) => s.items);
  const setQty = useCartStore((s) => s.setQty);
  const removeItem = useCartStore((s) => s.removeItem);

  if (!hasHydrated) return <div className="py-24 text-center text-muted">불러오는 중…</div>;

  if (items.length === 0) {
    return (
      <div className="py-24 text-center">
        <p className="text-4xl">🛒</p>
        <p className="mt-4 text-muted">장바구니가 비어 있습니다.</p>
        <Link href="/" className="btn btn-primary mt-5">
          쇼핑하러 가기
        </Link>
      </div>
    );
  }

  const itemsAmount = cartItemsAmount(items);
  const shippingFee = calcShippingFee(itemsAmount);
  const total = itemsAmount + shippingFee;
  const remainForFree = FREE_SHIPPING_THRESHOLD - itemsAmount;

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="space-y-3 lg:col-span-2">
        <h1 className="text-xl font-extrabold tracking-tight">장바구니</h1>
        {items.map((item) => (
          <div key={item.variantId} className="card card-soft flex gap-3.5 p-3.5">
            <ProductThumb src={item.thumbnailUrl} alt={item.productName} className="h-20 w-20 shrink-0 rounded-xl" />
            <div className="flex flex-1 flex-col">
              <p className="font-semibold">{item.productName}</p>
              <p className="text-sm text-muted">{item.optionName}</p>
              <div className="mt-auto flex items-center justify-between">
                <div className="flex items-center rounded-full border border-border">
                  <button onClick={() => setQty(item.variantId, item.qty - 1)} className="px-3 py-1 text-muted hover:text-ink">
                    −
                  </button>
                  <span className="w-8 text-center font-medium tabular">{item.qty}</span>
                  <button onClick={() => setQty(item.variantId, item.qty + 1)} className="px-3 py-1 text-muted hover:text-ink">
                    +
                  </button>
                </div>
                <span className="font-bold tabular">{formatKRW(item.unitPrice * item.qty)}</span>
              </div>
            </div>
            <button
              onClick={() => removeItem(item.variantId)}
              className="self-start text-sm text-muted transition hover:text-danger"
            >
              삭제
            </button>
          </div>
        ))}
      </div>

      <aside className="card card-soft h-fit space-y-3.5 p-5 lg:sticky lg:top-20">
        <h2 className="font-bold">결제 예상 금액</h2>
        {remainForFree > 0 && (
          <p className="rounded-xl bg-brand-soft px-3 py-2.5 text-xs font-medium text-brand">
            {formatKRW(remainForFree)} 더 담으면 무료배송!
          </p>
        )}
        <dl className="space-y-2 text-sm">
          <Row label="상품금액" value={formatKRW(itemsAmount)} />
          <Row label="배송비" value={shippingFee === 0 ? "무료" : formatKRW(shippingFee)} />
        </dl>
        <div className="flex items-center justify-between border-t border-border pt-3.5 text-lg font-extrabold">
          <span>합계</span>
          <span className="tabular">{formatKRW(total)}</span>
        </div>
        <button onClick={() => router.push("/checkout")} className="btn btn-primary w-full">
          주문하기
        </button>
      </aside>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <dt className="text-muted">{label}</dt>
      <dd className="tabular">{value}</dd>
    </div>
  );
}
