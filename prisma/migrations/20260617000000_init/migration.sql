-- 무전기샵 MVP 초기 스키마 (schema.sql 이식, carts/cart_items 제외)
-- Prisma는 CHECK 제약을 스키마로 표현 못 하므로 여기서 직접 부여한다.

-- ----- 회원 (카카오 SSO) -----
CREATE TABLE "users" (
    "id"           BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    "provider"     VARCHAR(20)  NOT NULL DEFAULT 'kakao',
    "provider_uid" VARCHAR(100) NOT NULL,
    "email"        VARCHAR(255),
    "name"         VARCHAR(100),
    "phone"        VARCHAR(20),
    "created_at"   TIMESTAMPTZ  NOT NULL DEFAULT now(),
    "updated_at"   TIMESTAMPTZ  NOT NULL DEFAULT now(),
    CONSTRAINT "uq_users_provider" UNIQUE ("provider", "provider_uid")
);

-- ----- 상품 -----
CREATE TABLE "products" (
    "id"            BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    "name"          VARCHAR(200) NOT NULL,
    "category"      VARCHAR(50)  NOT NULL,
    "summary"       VARCHAR(500),
    "description"   TEXT,
    "sale_price"    INTEGER      NOT NULL,
    "list_price"    INTEGER,
    "thumbnail_url" VARCHAR(500),
    "status"        VARCHAR(20)  NOT NULL DEFAULT 'on_sale',
    "created_at"    TIMESTAMPTZ  NOT NULL DEFAULT now(),
    "updated_at"    TIMESTAMPTZ  NOT NULL DEFAULT now(),
    CONSTRAINT "ck_products_status" CHECK ("status" IN ('on_sale','hidden')),
    CONSTRAINT "ck_products_price"  CHECK ("sale_price" >= 0)
);

-- ----- 상품 옵션 = SKU -----
CREATE TABLE "product_variants" (
    "id"          BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    "product_id"  BIGINT       NOT NULL REFERENCES "products"("id") ON DELETE RESTRICT,
    "option_name" VARCHAR(100) NOT NULL,
    "sku"         VARCHAR(50)  NOT NULL,
    "extra_price" INTEGER      NOT NULL DEFAULT 0,
    "stock_qty"   INTEGER      NOT NULL DEFAULT 0,
    "status"      VARCHAR(20)  NOT NULL DEFAULT 'on_sale',
    "created_at"  TIMESTAMPTZ  NOT NULL DEFAULT now(),
    "updated_at"  TIMESTAMPTZ  NOT NULL DEFAULT now(),
    CONSTRAINT "uq_variants_sku"    UNIQUE ("sku"),
    CONSTRAINT "ck_variants_stock"  CHECK ("stock_qty" >= 0),
    CONSTRAINT "ck_variants_status" CHECK ("status" IN ('on_sale','soldout'))
);
CREATE INDEX "ix_variants_product" ON "product_variants"("product_id");

-- ----- 주문 -----
CREATE TABLE "orders" (
    "id"             BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    "order_no"       VARCHAR(30)  NOT NULL,
    "user_id"        BIGINT       NOT NULL REFERENCES "users"("id") ON DELETE RESTRICT,
    "status"         VARCHAR(20)  NOT NULL DEFAULT 'pending',
    "items_amount"   INTEGER      NOT NULL,
    "shipping_fee"   INTEGER      NOT NULL DEFAULT 0,
    "total_amount"   INTEGER      NOT NULL,
    "receiver_name"  VARCHAR(100) NOT NULL,
    "receiver_phone" VARCHAR(20)  NOT NULL,
    "zipcode"        VARCHAR(10)  NOT NULL,
    "address1"       VARCHAR(300) NOT NULL,
    "address2"       VARCHAR(300),
    "delivery_msg"   VARCHAR(200),
    "created_at"     TIMESTAMPTZ  NOT NULL DEFAULT now(),
    "paid_at"        TIMESTAMPTZ,
    "restocked_at"   TIMESTAMPTZ,
    "updated_at"     TIMESTAMPTZ  NOT NULL DEFAULT now(),
    CONSTRAINT "uq_orders_no" UNIQUE ("order_no"),
    CONSTRAINT "ck_orders_status" CHECK ("status" IN
        ('pending','paid','preparing','shipped','delivered','confirmed','cancelled','refunded')),
    CONSTRAINT "ck_orders_total" CHECK ("total_amount" = "items_amount" + "shipping_fee")
);
CREATE INDEX "ix_orders_user"   ON "orders"("user_id");
CREATE INDEX "ix_orders_status" ON "orders"("status");

-- ----- 주문 상품 (스냅샷) -----
CREATE TABLE "order_items" (
    "id"           BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    "order_id"     BIGINT       NOT NULL REFERENCES "orders"("id") ON DELETE RESTRICT,
    "variant_id"   BIGINT       NOT NULL REFERENCES "product_variants"("id") ON DELETE RESTRICT,
    "product_name" VARCHAR(200) NOT NULL,
    "option_name"  VARCHAR(100) NOT NULL,
    "unit_price"   INTEGER      NOT NULL,
    "qty"          INTEGER      NOT NULL,
    "subtotal"     INTEGER      NOT NULL,
    CONSTRAINT "ck_oi_qty"      CHECK ("qty" > 0),
    CONSTRAINT "ck_oi_subtotal" CHECK ("subtotal" = "unit_price" * "qty")
);
CREATE INDEX "ix_order_items_order" ON "order_items"("order_id");

-- ----- 결제 -----
CREATE TABLE "payments" (
    "id"           BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    "order_id"     BIGINT       NOT NULL REFERENCES "orders"("id") ON DELETE RESTRICT,
    "pg"           VARCHAR(20)  NOT NULL DEFAULT 'toss',
    "pg_tid"       VARCHAR(100) NOT NULL,
    "method"       VARCHAR(30),
    "amount"       INTEGER      NOT NULL,
    "status"       VARCHAR(20)  NOT NULL DEFAULT 'ready',
    "approved_at"  TIMESTAMPTZ,
    "raw_response" JSONB,
    "created_at"   TIMESTAMPTZ  NOT NULL DEFAULT now(),
    "updated_at"   TIMESTAMPTZ  NOT NULL DEFAULT now(),
    CONSTRAINT "uq_payments_tid" UNIQUE ("pg_tid"),
    CONSTRAINT "ck_payments_status" CHECK ("status" IN
        ('ready','paid','cancelled','partial_cancelled','failed'))
);
CREATE INDEX "ix_payments_order" ON "payments"("order_id");

-- ----- 환불 -----
CREATE TABLE "refunds" (
    "id"            BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    "order_id"      BIGINT       NOT NULL REFERENCES "orders"("id") ON DELETE RESTRICT,
    "payment_id"    BIGINT       NOT NULL REFERENCES "payments"("id") ON DELETE RESTRICT,
    "amount"        INTEGER      NOT NULL,
    "reason"        VARCHAR(300),
    "status"        VARCHAR(20)  NOT NULL DEFAULT 'requested',
    "pg_cancel_tid" VARCHAR(100),
    "created_at"    TIMESTAMPTZ  NOT NULL DEFAULT now(),
    "processed_at"  TIMESTAMPTZ,
    CONSTRAINT "ck_refunds_status" CHECK ("status" IN ('requested','done','failed')),
    CONSTRAINT "ck_refunds_amount" CHECK ("amount" > 0)
);
CREATE INDEX "ix_refunds_order" ON "refunds"("order_id");

-- ----- 배송 -----
CREATE TABLE "shipments" (
    "id"           BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    "order_id"     BIGINT       NOT NULL REFERENCES "orders"("id") ON DELETE RESTRICT,
    "courier"      VARCHAR(50),
    "tracking_no"  VARCHAR(50),
    "shipped_at"   TIMESTAMPTZ,
    "delivered_at" TIMESTAMPTZ,
    "created_at"   TIMESTAMPTZ  NOT NULL DEFAULT now(),
    CONSTRAINT "uq_shipments_order" UNIQUE ("order_id")
);

-- ----- 어드민 계정 -----
CREATE TABLE "admin_users" (
    "id"            BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    "email"         VARCHAR(255) NOT NULL,
    "password_hash" VARCHAR(255) NOT NULL,
    "name"          VARCHAR(100),
    "created_at"    TIMESTAMPTZ  NOT NULL DEFAULT now(),
    CONSTRAINT "uq_admin_email" UNIQUE ("email")
);
