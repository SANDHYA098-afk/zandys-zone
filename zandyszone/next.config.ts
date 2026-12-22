import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static multi-page export: every route becomes its own HTML file in /out.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },

  experimental: {
    agentFeedback: true,
  },
  // Cache Components and Partial Prefetching are not supported with
  // `output: "export"` (see node_modules/next/dist/docs/app/guides/static-exports.md).
  cacheComponents: false,
  partialPrefetching: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
