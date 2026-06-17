import { PrismaClient } from "@prisma/client";

// BigInt id를 NextResponse.json이 직렬화할 때 throw하는 함정 차단.
// MVP 규모에선 id가 2^53을 넘지 않으므로 Number로 직렬화한다.
(BigInt.prototype as unknown as { toJSON: () => number }).toJSON = function () {
  return Number(this as unknown as bigint);
};

// dev에서 HMR로 PrismaClient가 중복 생성되는 것 방지 (커넥션 고갈)
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
