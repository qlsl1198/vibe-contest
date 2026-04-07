import path from "path";
import { fileURLToPath } from "url";
import type { NextConfig } from "next";

// 상위 폴더에 다른 lockfile 등이 있을 때 번들러가 `Desktop/Projects`를 컨텍스트로 잡아
// `tailwindcss`를 못 찾는 문제가 있어, 이 프로젝트의 node_modules로 고정합니다.
const projectRoot = path.dirname(fileURLToPath(import.meta.url));
const tailwindcssPath = path.join(projectRoot, "node_modules/tailwindcss");
const tailwindPostcssPath = path.join(projectRoot, "node_modules/@tailwindcss/postcss");

const nextConfig: NextConfig = {
  // 모노레포/상위 lockfile 환경에서 파일 추적 루트를 앱 폴더로 제한
  outputFileTracingRoot: projectRoot,
  turbopack: {
    root: projectRoot,
    resolveAlias: {
      tailwindcss: tailwindcssPath,
      "@tailwindcss/postcss": tailwindPostcssPath,
    },
  },
  webpack: (config) => {
    config.resolve = config.resolve ?? {};
    config.resolve.alias = {
      ...config.resolve.alias,
      tailwindcss: tailwindcssPath,
      "@tailwindcss/postcss": tailwindPostcssPath,
    };
    return config;
  },
  async redirects() {
    return [{ source: "/guide", destination: "/help", permanent: true }];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
