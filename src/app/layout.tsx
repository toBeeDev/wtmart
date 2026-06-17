import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/shared/providers/Providers";

export const metadata: Metadata = {
  title: "무전기마트 — 신상품 무전기 전문몰",
  description: "생활용·업무용·LTE 무전기와 악세서리. 안전한 토스 결제.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
