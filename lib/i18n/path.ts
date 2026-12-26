import { defaultLocale } from "./index";

/**
 * Address of a page. Spanish is the only language and has no prefix: /precios. "#anchor" and "?query" are accepted too.
 */
export function localePath(lang: string, path = ""): string {
  const rest = path === "/" ? "" : path;
  if (lang === defaultLocale) return rest.startsWith("/") ? rest : `/${rest}`;
  return `/${lang}${rest}`;
}
