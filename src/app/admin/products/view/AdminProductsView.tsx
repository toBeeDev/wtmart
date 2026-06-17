"use client";

import { useAdminProducts, useUpdateProduct } from "../../model/queries";
import { CreateProductForm } from "./CreateProductForm";
import { VariantRow } from "./VariantRow";
import { formatKRW } from "@/shared/lib/format";

export function AdminProductsView() {
  const { data: products, isLoading } = useAdminProducts();
  const updateProduct = useUpdateProduct();

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">상품 관리</h1>
      </div>
      <CreateProductForm />

      {isLoading && <p className="text-muted">불러오는 중…</p>}

      <div className="space-y-3">
        {products?.map((p) => (
          <div key={p.id} className="rounded-card border border-border bg-surface p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold">{p.name}</h3>
                  <span className="text-xs text-muted">{p.category}</span>
                  <span
                    className={`rounded px-2 py-0.5 text-xs ${
                      p.status === "hidden" ? "bg-slate-200 text-slate-600" : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {p.status === "hidden" ? "숨김" : "판매중"}
                  </span>
                </div>
                <p className="mt-0.5 text-sm tabular text-muted">{formatKRW(p.salePrice)}</p>
              </div>
              <button
                onClick={() =>
                  updateProduct.mutate({
                    id: p.id,
                    patch: { status: p.status === "hidden" ? "on_sale" : "hidden" },
                  })
                }
                className="rounded border border-border px-3 py-1 text-sm"
              >
                {p.status === "hidden" ? "판매 시작" : "숨기기"}
              </button>
            </div>
            <div className="mt-2 divide-y divide-border border-t border-border">
              {p.variants.map((v) => (
                <VariantRow key={v.id} variant={v} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
