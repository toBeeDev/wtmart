"use client";

import Link from "next/link";
import { signIn } from "next-auth/react";
import { useCheckoutViewModel } from "../viewmodel/useCheckoutViewModel";
import { formatKRW } from "@/shared/lib/format";

export function CheckoutView() {
  const vm = useCheckoutViewModel();

  if (!vm.hasHydrated || vm.status === "loading")
    return <div className="py-24 text-center text-muted">불러오는 중…</div>;

  if (!vm.isLoggedIn) {
    return (
      <div className="py-24 text-center">
        <p className="text-muted">주문하려면 로그인이 필요합니다.</p>
        <button onClick={() => signIn("kakao", { callbackUrl: "/checkout" })} className="btn btn-kakao mt-4">
          카카오로 로그인
        </button>
      </div>
    );
  }

  if (vm.items.length === 0) {
    return (
      <div className="py-24 text-center">
        <p className="text-muted">주문할 상품이 없습니다.</p>
        <Link href="/" className="btn btn-primary mt-4">
          쇼핑하러 가기
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="space-y-5 lg:col-span-2">
        <h1 className="text-xl font-extrabold tracking-tight">주문서</h1>

        <section className="card card-soft space-y-3.5 p-5">
          <h2 className="font-bold">배송지</h2>
          <Field label="받는 분" required>
            <input value={vm.form.receiverName} onChange={(e) => vm.updateField("receiverName", e.target.value)} className="input" placeholder="이름" />
          </Field>
          <Field label="연락처" required>
            <input value={vm.form.receiverPhone} onChange={(e) => vm.updateField("receiverPhone", e.target.value)} className="input" placeholder="010-0000-0000" inputMode="tel" />
          </Field>
          <div className="grid grid-cols-[1fr_2fr] gap-2">
            <Field label="우편번호" required>
              <input value={vm.form.zipcode} onChange={(e) => vm.updateField("zipcode", e.target.value)} className="input" placeholder="00000" />
            </Field>
            <Field label="기본주소" required>
              <input value={vm.form.address1} onChange={(e) => vm.updateField("address1", e.target.value)} className="input" placeholder="도로명/지번 주소" />
            </Field>
          </div>
          <Field label="상세주소">
            <input value={vm.form.address2} onChange={(e) => vm.updateField("address2", e.target.value)} className="input" placeholder="동/호수 등" />
          </Field>
          <Field label="배송 메모">
            <input value={vm.form.deliveryMsg} onChange={(e) => vm.updateField("deliveryMsg", e.target.value)} className="input" placeholder="문 앞에 놓아주세요 등" />
          </Field>
        </section>

        <section className="card card-soft space-y-2.5 p-5">
          <h2 className="font-bold">주문 상품</h2>
          {vm.items.map((i) => (
            <div key={i.variantId} className="flex justify-between text-sm">
              <span className="text-ink-2">
                {i.productName} · {i.optionName} × {i.qty}
              </span>
              <span className="font-medium tabular">{formatKRW(i.unitPrice * i.qty)}</span>
            </div>
          ))}
        </section>
      </div>

      <aside className="card card-soft h-fit space-y-3.5 p-5 lg:sticky lg:top-20">
        <h2 className="font-bold">결제 금액</h2>
        <dl className="space-y-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted">상품금액</dt>
            <dd className="tabular">{formatKRW(vm.itemsAmount)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted">배송비</dt>
            <dd className="tabular">{vm.shippingFee === 0 ? "무료" : formatKRW(vm.shippingFee)}</dd>
          </div>
        </dl>
        <div className="flex justify-between border-t border-border pt-3.5 text-lg font-extrabold">
          <span>총 결제금액</span>
          <span className="tabular">{formatKRW(vm.total)}</span>
        </div>

        {vm.error && <p className="text-sm text-danger">{vm.error}</p>}

        <button onClick={vm.submit} disabled={!vm.canSubmit} className="btn btn-primary w-full">
          {vm.paying ? "결제창 여는 중…" : `${formatKRW(vm.total)} 결제하기`}
        </button>
        <p className="text-center text-xs text-muted">토스페이먼츠 안전결제</p>
      </aside>
    </div>
  );
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block space-y-1.5">
      <span className="text-sm font-medium text-ink-2">
        {label}
        {required && <span className="text-danger"> *</span>}
      </span>
      {children}
    </label>
  );
}
