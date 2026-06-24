import { Suspense } from "react";
import { ProductListView } from "../view/ProductListView";

export const metadata = {
  title: "PRODUCT · 무전기마트",
  description: "생활용·업무용 무전기와 악세서리·중고·렌탈 전체 상품",
};

export default function ProductsPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      {/* 페이지 헤더 */}
      <div className="mb-12 border-b border-border pb-8">
        <p className="eyebrow text-brand">ALL PRODUCTS</p>
        <h1 className="display mt-3 text-[2rem] leading-tight sm:text-[2.6rem]">제품</h1>
        <p className="mt-3 max-w-md text-sm font-light text-muted">
          생활용·업무용 무전기부터 악세서리·중고·렌탈까지 한눈에. 현장에 꼭 맞는 모델을 골라보세요.
        </p>
      </div>

      <Suspense fallback={<div className="py-16 text-center text-muted">불러오는 중…</div>}>
        <ProductListView />
      </Suspense>
    </div>
  );
}
