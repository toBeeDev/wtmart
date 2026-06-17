"use client";

import { Suspense } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";

function LoginInner() {
  const params = useSearchParams();
  const callbackUrl = params.get("callbackUrl") ?? "/";
  return (
    <div className="grid min-h-screen place-items-center px-4">
      <div className="w-full max-w-sm space-y-6 text-center">
        <Link href="/" className="inline-flex items-center gap-2 text-2xl font-extrabold tracking-tight">
          <span className="relative grid h-8 w-8 place-items-center rounded-[10px] bg-brand">
            <span className="absolute h-2 w-2 rounded-full bg-white" />
            <span className="absolute h-4 w-4 rounded-full border border-white/70" />
          </span>
          무전기마트
        </Link>
        <p className="text-muted">간편하게 카카오로 시작하세요.</p>
        <button onClick={() => signIn("kakao", { callbackUrl })} className="btn btn-kakao w-full">
          카카오로 로그인
        </button>
        <Link href="/" className="block text-sm text-muted hover:text-ink">
          둘러보기
        </Link>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginInner />
    </Suspense>
  );
}
