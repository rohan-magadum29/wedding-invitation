import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  allowedDevOrigins : ["192.168.1.10"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        source: "/(Music|Images)/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=172800",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
