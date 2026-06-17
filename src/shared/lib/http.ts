// Route Handler 공통: 표준 응답 + 세션 가드 + 에러 핸들링.
import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { auth } from "./auth";
import { TossError } from "./toss";

export function ok<T>(data: T, init?: ResponseInit) {
  return NextResponse.json(data, init);
}

export function fail(code: string, message: string, status: number) {
  return NextResponse.json({ error: { code, message } }, { status });
}

/** 세션의 고객 user_id를 서버에서 신뢰 취득. 없으면 401 throw. (클라 입력 금지) */
export async function requireUserId(): Promise<bigint> {
  const session = await auth();
  if (!session?.user?.id || session.user.role !== "customer") {
    throw new HttpError(401, "UNAUTHORIZED", "로그인이 필요합니다.");
  }
  return BigInt(session.user.id);
}

/** 어드민 세션 가드. */
export async function requireAdmin(): Promise<bigint> {
  const session = await auth();
  if (!session?.user?.id || session.user.role !== "admin") {
    throw new HttpError(403, "FORBIDDEN", "관리자 권한이 필요합니다.");
  }
  return BigInt(session.user.id);
}

/** Route Handler에서 throw하는 도메인 에러. */
export class HttpError extends Error {
  constructor(
    public status: number,
    public code: string,
    message: string,
  ) {
    super(message);
  }
}

/** try/catch 보일러플레이트 제거 래퍼. */
export async function handle(fn: () => Promise<Response>): Promise<Response> {
  try {
    return await fn();
  } catch (e) {
    if (e instanceof HttpError) return fail(e.code, e.message, e.status);
    if (e instanceof ZodError) {
      return fail("VALIDATION", e.issues[0]?.message ?? "입력값이 올바르지 않습니다.", 400);
    }
    if (e instanceof TossError) {
      return fail(e.code, e.message, 502);
    }
    console.error("[api] unhandled", e);
    return fail("INTERNAL", "서버 오류가 발생했습니다.", 500);
  }
}
