import { HomeHero } from "./view/HomeHero";
import { ProductShowcase } from "./view/ProductShowcase";
import { ResourceCards } from "./view/ResourceCards";
import { NewsSection } from "./view/NewsSection";
import { GuideSection } from "./view/GuideSection";
import { StoreSection } from "./view/StoreSection";
import { ContactSection } from "./view/ContactSection";

export default function HomePage() {
  return (
    <>
      <HomeHero />

      {/* 제품 쇼케이스 */}
      <section className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <ProductShowcase />
      </section>

      {/* 자료실 / 동영상 */}
      <section id="resources" className="scroll-mt-24 bg-bg">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <ResourceCards />
        </div>
      </section>

      {/* 슬기로운 무전기 생활 */}
      <section id="guide" className="scroll-mt-24">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="mb-8">
            <p className="eyebrow text-brand">GUIDE</p>
            <h2 className="display mt-3 text-2xl font-bold sm:text-[1.9rem]">슬기로운 무전기 생활</h2>
          </div>
          <GuideSection />
        </div>
      </section>

      {/* NEWS */}
      <section id="news" className="scroll-mt-24 bg-bg">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <NewsSection />
        </div>
      </section>

      {/* CONTACT — 매장 안내 + 문의 폼 */}
      <section id="contact" className="scroll-mt-20 bg-bg">
        <div className="mx-auto w-full max-w-6xl px-5 pt-16 sm:px-8 sm:pt-20">
          <StoreSection />
        </div>
      </section>
      <ContactSection />
    </>
  );
}
