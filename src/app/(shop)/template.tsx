"use client";

// 라우트 전환 시 미세한 페이드+업 — template은 네비게이션마다 리마운트되어 진입 애니메이션 제공.
import { motion, useReducedMotion } from "motion/react";

export default function ShopTemplate({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 8 }}
      animate={reduce ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
