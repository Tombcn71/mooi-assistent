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
    return [
      { source: "/d/:id", destination: "/nl/d/:id" },
    ];
  },
  async redirects() {
    const sectors = ["administratiekantoren", "adviesbureaus", "opleidingsinstituten", "installatiebedrijven"];
    const old: Record<string, string> = {
      gestorias: "administratiekantoren",
      inmobiliarias: "adviesbureaus",
      formacion: "opleidingsinstituten",
      instaladores: "installatiebedrijven",
      makelaars: "adviesbureaus",
      installateurs: "installatiebedrijven",
      ...Object.fromEntries(sectors.map((s) => [s, s])),
    };
    return [
      // Old page addresses keep working (/sectores/ and /sectoren/ both go to the design's page names).
      ...["sectores", "sectoren"].flatMap((dir) =>
        Object.entries(old).map(([from, to]) => ({
          source: `/:lang/${dir}/${from}`,
          destination: `/:lang/${to}`,
          permanent: true,
        })),
      ),
    ];
  },
};

export default nextConfig;
