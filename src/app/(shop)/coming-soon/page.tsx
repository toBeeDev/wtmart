import Link from "next/link";
import { Container } from "@/shared/components/Container";

// 2차 기능(렌탈/중고/전용결제) 준비중 안내
export default async function ComingSoonPage({
  searchParams,
}: {
  searchParams: Promise<{ title?: string }>;
}) {
  const { title } = await searchParams;
  const name = title?.replace(/\+/g, " ") ?? "해당 서비스";

  return (
    <Container>
      <div className="py-24 text-center">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand-soft text-3xl">🛠️</div>
        <h1 className="mt-5 text-xl font-extrabold tracking-tight">{name} 준비중이에요</h1>
        <p className="mt-2 text-muted">곧 만나보실 수 있도록 준비하고 있어요. 조금만 기다려주세요!</p>
        <Link href="/" className="btn btn-primary mt-6">
          신상품 보러가기
        </Link>
      </div>
    </Container>
  );
}
