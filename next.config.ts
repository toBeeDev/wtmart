import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 유튜브 썸네일 (슬기로운 무전기 생활 섹션)
    remotePatterns: [{ protocol: "https", hostname: "img.youtube.com" }],
  },
};

export default nextConfig;
