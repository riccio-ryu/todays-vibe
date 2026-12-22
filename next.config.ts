import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // 같은 Wi-Fi의 휴대폰에서 dev 서버 접속 시 HMR·dev 폰트 허용 (개발 전용, 배포엔 영향 없음)
  allowedDevOrigins: ["192.168.0.101"],
  reactCompiler: true,
  turbopack: {
    root: path.resolve(__dirname),
  },
  webpack(config) {
    config.resolve.modules = [
      path.resolve(__dirname, "node_modules"),
      "node_modules",
    ];
    return config;
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
      { protocol: "https", hostname: "avatars.githubusercontent.com" },
      { protocol: "https", hostname: "ssl.pstatic.net" },
      { protocol: "https", hostname: "phinf.pstatic.net" },
    ],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          // Firebase signInWithPopup이 팝업↔부모창 통신에 필요
          { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
        ],
      },
    ];
  },
};

export default nextConfig;
