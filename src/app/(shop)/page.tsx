import { HomeHero } from "./view/HomeHero";
import { CollectionSection } from "./view/CollectionSection";
import { FeaturedProducts } from "./view/FeaturedProducts";
import { AboutSection } from "./view/AboutSection";
import { ContactSection } from "./view/ContactSection";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <CollectionSection />
      <FeaturedProducts />
      <AboutSection />

      {/* CONTACT — 대량구매·렌탈 문의 폼 */}
      <section id="contact" className="scroll-mt-20">
        <ContactSection />
      </section>
    </>
  );
}
