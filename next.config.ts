import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  serverExternalPackages: ["playwright-core", "@sparticuz/chromium"],
  // Ship the browser binaries (and playwright's data files) with the demo function on Vercel.
  outputFileTracingIncludes: {
    "/api/demo": ["./node_modules/@sparticuz/chromium/bin/**/*", "./node_modules/playwright-core/**/*"],
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async rewrites() {
    // Short share links: /d/abc123 -> the demo page (language comes from the stored demo)
    return [{ source: "/d/:id", destination: "/es/d/:id" }];
  },
  async redirects() {
    return [
      { source: "/", destination: "/es", permanent: false },
      // The Dutch version was removed; send old links to the Spanish site.
      { source: "/nl", destination: "/es", permanent: true },
      { source: "/nl/:path*", destination: "/es/:path*", permanent: true },
    ];
  },
};

export default nextConfig;
