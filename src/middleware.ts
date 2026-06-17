// /admin·/api/admin 가드 (엣지). authConfig만 사용해 prisma/bcrypt를 엣지 번들에서 배제.
import NextAuth from "next-auth";
import { NextResponse } from "next/server";
import { authConfig } from "@/shared/lib/auth.config";

const { auth } = NextAuth(authConfig);

export default auth((req) => {
  const { pathname } = req.nextUrl;
  const isAdmin = req.auth?.user?.role === "admin";

  // 어드민 API: 리다이렉트 대신 403 JSON
  if (pathname.startsWith("/api/admin")) {
    if (!isAdmin) {
      return NextResponse.json(
        { error: { code: "FORBIDDEN", message: "관리자 권한이 필요합니다." } },
        { status: 403 },
      );
    }
    return NextResponse.next();
  }

  // 어드민 화면: 로그인 페이지는 통과, 나머지는 비관리자면 로그인으로
  if (pathname.startsWith("/admin") && pathname !== "/admin/login") {
    if (!isAdmin) {
      return NextResponse.redirect(new URL("/admin/login", req.nextUrl.origin));
    }
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
