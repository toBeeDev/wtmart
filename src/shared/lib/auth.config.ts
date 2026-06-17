// 엣지-안전한 Auth.js 기본 설정 (prisma/bcrypt 미포함).
// middleware(엣지)와 full auth.ts가 공유한다. DB가 필요한 부분은 auth.ts에만 둔다.
import type { NextAuthConfig } from "next-auth";
import Kakao from "next-auth/providers/kakao";

export const authConfig = {
  session: { strategy: "jwt" },
  trustHost: true,
  pages: { signIn: "/login" },
  // Kakao는 DB를 쓰지 않아 엣지 안전. Credentials(어드민)는 bcrypt/prisma라 auth.ts에서 추가.
  providers: [
    Kakao({
      clientId: process.env.AUTH_KAKAO_ID,
      clientSecret: process.env.AUTH_KAKAO_SECRET,
    }),
  ],
  callbacks: {
    // 토큰 클레임 → 세션 노출 (DB 접근 없음 → 엣지/미들웨어 안전)
    session({ session, token }) {
      if (session.user) {
        session.user.id = (token.uid as string) ?? "";
        session.user.role = (token.role as "customer" | "admin") ?? "customer";
      }
      return session;
    },
  },
} satisfies NextAuthConfig;
