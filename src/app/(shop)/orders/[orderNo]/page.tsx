import { OrderDetailView } from "./view/OrderDetailView";
import { Container } from "@/shared/components/Container";

export default async function OrderDetailPage({ params }: { params: Promise<{ orderNo: string }> }) {
  const { orderNo } = await params;
  return (
    <Container>
      <OrderDetailView orderNo={orderNo} />
    </Container>
  );
}
