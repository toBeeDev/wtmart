# 무전기마트 (wtmart)

신상품 무전기 판매 쇼핑몰 MVP. "고객이 사고 → 배송하는 한 바퀴"가 도는 최소 제품.
Next.js(App Router 풀스택) + Prisma/PostgreSQL + Auth.js(카카오 SSO / 어드민 Credentials) + 토스페이먼츠.

## 스택
- Next.js 16 (App Router, `/api` Route Handler 백엔드) · React 19 · TypeScript
- PostgreSQL + Prisma 6
- Auth.js (NextAuth v5, JWT 세션) — 고객 카카오, 어드민 email/password
- 토스페이먼츠 (client SDK + 서버 confirm + 웹훅 서명검증)
- TanStack Query v5 · Zustand v5(cart) · Tailwind v4

## 아키텍처
- `frontend(MVVM) → /api Route Handler → Prisma/Postgres`
- 결제·주문 라우트는 풀 MVVM(`model`/`view`/`viewmodel`), 단순 조회는 경량(`model`/`view`)
- 핵심 비즈니스 로직: `src/shared/lib/orderService.ts` (주문생성·결제확정·취소·환불·반품입고)
- 결제 확정 함수 `finalizePaidOrder`를 confirm/webhook이 공유 (pg_tid UNIQUE 멱등)

## 로컬 실행
```bash
pnpm install
cp .env.example .env   # 값 채우기 (아래 참고)

# DB 준비 후
pnpm db:migrate        # prisma migrate deploy (CHECK 제약 포함 초기 스키마)
pnpm db:seed           # 샘플 상품 + 어드민(admin@wtmart.test / admin1234)

pnpm dev               # http://localhost:3000  (어드민: /admin/login)
```

### 필요한 환경변수 (`.env`)
- `DATABASE_URL` — PostgreSQL 접속 문자열
- `AUTH_SECRET` — `openssl rand -base64 32`
- `AUTH_KAKAO_ID` / `AUTH_KAKAO_SECRET` — 카카오 OAuth 앱 (Redirect URI: `/api/auth/callback/kakao`)
- `NEXT_PUBLIC_TOSS_CLIENT_KEY` — 토스 클라이언트 키(브라우저 노출 OK)
- `TOSS_SECRET_KEY` — 토스 시크릿 키 (**서버 전용, NEXT_PUBLIC 금지**)
- `TOSS_WEBHOOK_SECRET` — 웹훅 서명검증용
- `NEXT_PUBLIC_BASE_URL` — 결제 리다이렉트/웹훅 베이스

## 한 바퀴 검증 순서 (토스 테스트키)
1. 상품 목록 → 상세에서 옵션 선택 → 장바구니 → 주문서 작성
2. 카카오 로그인 → 결제(토스 테스트 결제) → `/checkout/success`에서 confirm → 주문완료
3. 어드민: 송장 입력(출고) → 출고 후 환불 → 반품입고 확인(재고 복원)
4. 멱등 확인: webhook 재수신/confirm 중복 호출 시 `pg_tid` UNIQUE로 1회만 반영

## 관통 원칙 (스펙 §4)
1. 주문은 스냅샷 (`order_items`에 상품명·단가 박제)
2. 재고는 `stock_qty` 한 곳 — 조건부 UPDATE(`stock_qty >= qty`)로 동시성
3. 금액 3분리 + total 서버 재계산 후 결제금액 검증
4. 상태는 `orders.status` 일원화
5. `payments.pg_tid` UNIQUE → 멱등
6. 재고 복원은 출고 종속 — 출고 전 취소=자동복원 / 출고 후 환불=반품입고 확인 후 복원

## MVP 범위 메모 / 알려진 갭
- `carts` 테이블 미사용 — 장바구니는 cartStore(Zustand persist)
- 어드민/고객 세션은 단일 Auth.js 인스턴스 + role 클레임으로 분리(스펙의 "쿠키 완전분리"는 2차)
- 구매확정 자동 7일 전이(스케줄러)는 미구현 — 현재 수동/추후 cron
- `orders.restocked_at` 컬럼을 추가해 반품입고 재고복원을 1회만 허용(유령재고 차단)
- 부분환불·교환·게시판·렌탈 등은 2차
