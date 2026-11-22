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

  async redirects() {
    return [
      {
        source: "/documents",
        destination: "/document",
        permanent: true,
      },
      {
        source: "/documents/:path*",
        destination: "/document/:path*",
        permanent: true,
      },
      {
        source: "/print-books",
        destination: "/priting",
        permanent: true,
      },
      {
        source: "/print-books/:path*",
        destination: "/priting/:path*",
        permanent: true,
      },
      {
        source: "/printing",
        destination: "/priting",
        permanent: true,
      },
      {
        source: "/printing/:path*",
        destination: "/priting/:path*",
        permanent: true,
      },
    ];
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
