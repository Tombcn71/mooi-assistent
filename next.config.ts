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
    // Old sector addresses (Mooi Assistent and Klerk AI) go to the Spanish sector pages.
    const old: Record<string, string> = {
      gestorias: "gestorias",
      administratiekantoren: "gestorias",
      inmobiliarias: "consultorias",
      adviesbureaus: "consultorias",
      makelaars: "consultorias",
      consultorias: "consultorias",
      formacion: "formacion",
      opleidingsinstituten: "formacion",
      instaladores: "instaladores",
      installateurs: "instaladores",
      installatiebedrijven: "instaladores",
    };
    return ["sectores", "sectoren"].flatMap((dir) =>
      Object.entries(old).flatMap(([from, to]) => [
        { source: `/${dir}/${from}`, destination: `/${to}`, permanent: true },
        { source: `/:lang(es|en|nl)/${dir}/${from}`, destination: `/${to}`, permanent: true },
      ]),
    );
  },
};

export default nextConfig;
