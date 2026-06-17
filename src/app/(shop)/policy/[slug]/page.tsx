import { notFound } from "next/navigation";
import { Container } from "@/shared/components/Container";

// 법무 고지 페이지(스텁). 실제 약관/방침 문구는 운영 확정 시 교체.
const POLICIES: Record<string, { title: string; body: string }> = {
  terms: {
    title: "이용약관",
    body: "본 약관은 무전기마트(이하 '회사')이 제공하는 전자상거래 서비스의 이용 조건을 규정합니다. (운영 확정 시 정식 약관으로 교체)",
  },
  privacy: {
    title: "개인정보처리방침",
    body: "회사는 관련 법령에 따라 회원의 개인정보를 보호하며, 수집 항목·이용 목적·보유 기간을 본 방침에 따라 처리합니다. 결제정보는 토스페이먼츠에서 처리하며 회사는 카드정보를 저장하지 않습니다. (운영 확정 시 교체)",
  },
  withdrawal: {
    title: "청약철회 안내",
    body: "실물 상품은 수령 후 7일 이내에 청약철회가 가능합니다. 단, 상품의 훼손이 소비자의 책임 있는 사유로 발생한 경우 등 관련 법령상 예외에 해당하면 철회가 제한될 수 있습니다. 반품 배송비는 환불 사유에 따라 고객 또는 회사가 부담합니다. 자세한 사항은 고객센터로 문의해 주세요.",
  },
};

export default async function PolicyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const policy = POLICIES[slug];
  if (!policy) notFound();
  return (
    <Container>
      <article className="mx-auto max-w-2xl space-y-3">
        <h1 className="text-xl font-extrabold tracking-tight">{policy.title}</h1>
        <p className="whitespace-pre-wrap leading-relaxed text-muted">{policy.body}</p>
      </article>
    </Container>
  );
}
