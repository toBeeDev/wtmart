import { ProductDetailView } from "./view/ProductDetailView";
import { Container } from "@/shared/components/Container";

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <Container>
      <ProductDetailView id={id} />
    </Container>
  );
}
