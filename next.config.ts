import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/shared/i18n/request.ts");

const nextConfig: NextConfig = {

  /* config options here */

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },

  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "uchkun.geekspro.kg",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "uchkun-s3-minio",
        port: "9000",
        pathname: "/**",
      },
    ],
  },
};

// Обязательно оборачиваем конфигурацию в withNextIntl
export default withNextIntl(nextConfig);
