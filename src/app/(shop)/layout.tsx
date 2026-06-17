import { Header } from "@/shared/components/Header";
import { Footer } from "@/shared/components/Footer";

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main className="w-full flex-1">{children}</main>
      <Footer />
    </>
  );
}
