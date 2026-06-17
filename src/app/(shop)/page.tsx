import { Suspense } from "react";
import { HomeHero } from "./view/HomeHero";
import { ProductListView } from "./view/ProductListView";
import { GuideSection } from "./view/GuideSection";
import { CareSection } from "./view/CareSection";
import { Container } from "@/shared/components/Container";
import { SectionHeader } from "@/shared/components/SectionHeader";

export default function HomePage() {
  return (
    <>
      <HomeHero />

      {/* 추천 상품 — 히어로 위로 올라온 시트 */}
      <section className="relative z-10 -mt-7 rounded-t-[28px] bg-bg">
        <Container className="py-12">
          <Suspense fallback={<div className="py-12 text-center text-muted">불러오는 중…</div>}>
            <ProductListView />
          </Suspense>
        </Container>
      </section>

      {/* 슬기로운 무전기 생활 — 유튜브 사용법 (회색 밴드) */}
      <section id="guide" className="scroll-mt-20 bg-surface">
        <Container className="py-16">
          <SectionHeader
            title="슬기로운 무전기 생활"
            subtitle="무전기를 더 똑똑하게 쓰는 법, 영상으로 만나보세요"
            moreHref="https://www.youtube.com/results?search_query=무전기+사용법"
            moreLabel="유튜브에서 더보기"
          />
          <GuideSection />
        </Container>
      </section>

      {/* 케어 / 이용 안내 (회색 밴드) */}
      <section className="bg-bg">
        <Container className="py-16">
          <CareSection />
        </Container>
      </section>
    </>
  );
}
