import { Suspense } from "react";
import Link from "next/link";
import { Container } from "@/shared/components/Container";

function FailContent({ searchParams }: { searchParams: Record<string, string | undefined> }) {
  const message = searchParams.message ?? "결제가 취소되었거나 실패했습니다.";
  return (
    <div className="py-24 text-center">
      <p className="text-3xl">😢</p>
      <p className="mt-3 font-bold">결제를 완료하지 못했습니다</p>
      <p className="mt-1 text-sm text-muted">{message}</p>
      <Link href="/cart" className="btn btn-outline mt-5">
        장바구니로 돌아가기
      </Link>
    </div>
  );
}

export default async function PaymentFailPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const sp = await searchParams;
  return (
    <Container>
      <Suspense>
        <FailContent searchParams={sp} />
      </Suspense>
    </Container>
  );
}
