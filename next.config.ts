import { withSentryConfig } from "@sentry/nextjs/config";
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

export default withSentryConfig(nextConfig, {
  // For all available options, see:
  // https://docs.sentry.io/platforms/javascript/guides/nextjs/sourcemaps/uploading/bundler-plugin-options/

  org: "riccio-lab",

  project: "todays-vibe",

  // Only print logs for uploading source maps in CI
  silent: !process.env.CI,

  // For all available options, see:
  // https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/

  // Upload a larger set of source maps for prettier stack traces (increases build time)
  widenClientFileUpload: true,

  // 광고 차단 우회(tunnel)는 여기 tunnelRoute 대신 Sentry.init에서 켠다 (tunnelRoute는 SDK 11.28부터 deprecated).
  //   브라우저 src/instrumentation-client.ts → tunnel: true
  //   서버 sentry.server.config.ts → integrations: [Sentry.serveTunnelIntegration()]
  // 브라우저는 DSN 해시 경로(예: /k3x9q2a)로 보낸다. src/proxy.ts의 3번 분기(통과)를 타므로 막히지 않는다.

  webpack: {
    // Enables automatic instrumentation of Vercel Cron Monitors. (Does not yet work with App Router route handlers.)
    // See the following for more information:
    // https://docs.sentry.io/product/crons/
    // https://vercel.com/docs/cron-jobs
    automaticVercelMonitors: true,

    // Tree-shaking options for reducing bundle size
    treeshake: {
      // Automatically tree-shake Sentry logger statements to reduce bundle size
      removeDebugLogging: true,
    },
  },
});
