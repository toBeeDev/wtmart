import { Suspense } from "react";
import { PaymentSuccessView } from "./view/PaymentSuccessView";
import { Container } from "@/shared/components/Container";

export default function PaymentSuccessPage() {
  return (
    <Container>
      <Suspense fallback={<div className="py-24 text-center text-muted">불러오는 중…</div>}>
        <PaymentSuccessView />
      </Suspense>
    </Container>
  );
}
