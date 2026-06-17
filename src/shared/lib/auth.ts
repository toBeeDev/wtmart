// Full Auth.js 설정 — authConfig(엣지 공유) + DB가 필요한 Credentials/jwt 콜백.
// 세션 전략 = JWT. user_id는 서버에서만 신뢰(토큰 클레임), 클라 입력 금지.
//
// 트레이드오프: 스펙은 고객/어드민 "다른 쿠키" 분리를 이상으로 두지만, v5 단일 인스턴스로는
// 쿠키 분리가 번거로워 MVP에선 단일 인스턴스 + role 클레임으로 구분한다. 어드민은 credentials,
// 고객은 kakao 프로바이더로만 진입하므로 진입 경로 자체가 분리되고 미들웨어가 role을 가드한다.
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { authConfig } from "./auth.config";
import { prisma } from "./prisma";

export const ADMIN_PROVIDER_ID = "admin-credentials";

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    ...authConfig.providers,
    Credentials({
      id: ADMIN_PROVIDER_ID,
      name: "Admin",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const email = credentials?.email as string | undefined;
        const password = credentials?.password as string | undefined;
        if (!email || !password) return null;

        const admin = await prisma.adminUser.findUnique({ where: { email } });
        if (!admin) return null;

        const valid = await bcrypt.compare(password, admin.passwordHash);
        if (!valid) return null;

        return { id: admin.id.toString(), email: admin.email, name: admin.name ?? "관리자" };
      },
    }),
  ],
  callbacks: {
    ...authConfig.callbacks,
    async jwt({ token, account, user }) {
      // 고객: 카카오 최초 로그인 시 users upsert 후 db id를 토큰에 심는다.
      if (account?.provider === "kakao") {
        const providerUid = account.providerAccountId;
        const dbUser = await prisma.user.upsert({
          where: { provider_providerUid: { provider: "kakao", providerUid } },
          update: { email: user?.email ?? undefined, name: user?.name ?? undefined },
          create: {
            provider: "kakao",
            providerUid,
            email: user?.email ?? null,
            name: user?.name ?? null,
          },
        });
        token.uid = dbUser.id.toString();
        token.role = "customer";
      }
      // 어드민: credentials authorize 성공 시
      if (account?.provider === ADMIN_PROVIDER_ID && user) {
        token.uid = user.id as string;
        token.role = "admin";
      }
      return token;
    },
  },
});
