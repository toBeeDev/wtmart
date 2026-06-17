"use client";

import { useState } from "react";
import { useCreateProduct } from "../../model/queries";
import { CATEGORIES } from "@/app/(shop)/model/types";

type VariantDraft = { optionName: string; sku: string; extraPrice: number; stockQty: number };

const EMPTY_VARIANT: VariantDraft = { optionName: "", sku: "", extraPrice: 0, stockQty: 0 };

export function CreateProductForm() {
  const create = useCreateProduct();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [category, setCategory] = useState<string>(CATEGORIES[0]);
  const [salePrice, setSalePrice] = useState(0);
  const [listPrice, setListPrice] = useState("");
  const [summary, setSummary] = useState("");
  const [variants, setVariants] = useState<VariantDraft[]>([{ ...EMPTY_VARIANT }]);
  const [error, setError] = useState<string | null>(null);

  function reset() {
    setName("");
    setSalePrice(0);
    setListPrice("");
    setSummary("");
    setVariants([{ ...EMPTY_VARIANT }]);
  }

  function setVariant(idx: number, patch: Partial<VariantDraft>) {
    setVariants((vs) => vs.map((v, i) => (i === idx ? { ...v, ...patch } : v)));
  }

  async function submit() {
    setError(null);
    if (!name.trim() || salePrice <= 0 || variants.some((v) => !v.optionName.trim() || !v.sku.trim())) {
      setError("상품명·판매가·옵션(이름/SKU)을 입력해 주세요.");
      return;
    }
    try {
      await create.mutateAsync({
        name,
        category,
        salePrice,
        listPrice: listPrice ? Number(listPrice) : null,
        summary: summary || undefined,
        variants,
      });
      reset();
      setOpen(false);
    } catch (e) {
      setError(e instanceof Error ? e.message : "등록 실패");
    }
  }

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="rounded-md bg-ink px-4 py-2 text-sm font-medium text-white"
      >
        + 상품 등록
      </button>
    );
  }

  return (
    <div className="space-y-3 rounded-card border border-border bg-surface p-4">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold">새 상품 등록</h2>
        <button onClick={() => setOpen(false)} className="text-sm text-muted">
          닫기
        </button>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="상품명" className="input col-span-2" />
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="input">
          {CATEGORIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <input
          type="number"
          value={salePrice || ""}
          onChange={(e) => setSalePrice(Number(e.target.value))}
          placeholder="판매가"
          className="input"
        />
        <input
          type="number"
          value={listPrice}
          onChange={(e) => setListPrice(e.target.value)}
          placeholder="소비자가(취소선, 선택)"
          className="input"
        />
        <input value={summary} onChange={(e) => setSummary(e.target.value)} placeholder="요약(선택)" className="input" />
      </div>

      <div className="space-y-2">
        <p className="text-sm font-medium">옵션(SKU)</p>
        {variants.map((v, idx) => (
          <div key={idx} className="grid grid-cols-[2fr_1.5fr_1fr_1fr_auto] gap-2">
            <input
              value={v.optionName}
              onChange={(e) => setVariant(idx, { optionName: e.target.value })}
              placeholder="옵션명"
              className="input"
            />
            <input
              value={v.sku}
              onChange={(e) => setVariant(idx, { sku: e.target.value })}
              placeholder="SKU"
              className="input"
            />
            <input
              type="number"
              value={v.extraPrice || ""}
              onChange={(e) => setVariant(idx, { extraPrice: Number(e.target.value) })}
              placeholder="추가금"
              className="input"
            />
            <input
              type="number"
              value={v.stockQty || ""}
              onChange={(e) => setVariant(idx, { stockQty: Number(e.target.value) })}
              placeholder="재고"
              className="input"
            />
            <button
              onClick={() => setVariants((vs) => vs.filter((_, i) => i !== idx))}
              disabled={variants.length === 1}
              className="px-2 text-muted disabled:opacity-30"
            >
              ✕
            </button>
          </div>
        ))}
        <button
          onClick={() => setVariants((vs) => [...vs, { ...EMPTY_VARIANT }])}
          className="text-sm text-brand"
        >
          + 옵션 추가
        </button>
      </div>

      {error && <p className="text-sm text-danger">{error}</p>}
      <button
        onClick={submit}
        disabled={create.isPending}
        className="rounded-md bg-brand px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
      >
        {create.isPending ? "등록 중…" : "등록"}
      </button>
    </div>
  );
}
