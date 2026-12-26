"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";
import { defaultLocale } from "@/lib/i18n";
import { localePath } from "@/lib/i18n/path";

/** Klerk IA is Spanish only; kept as a hook so pages read the language in one place. */
export function useLang() {
  usePathname();
  return defaultLocale;
}

type Props = Omit<ComponentProps<typeof NextLink>, "href"> & {
  to: string;
  hash?: string;
  search?: Record<string, string | number | boolean | undefined>;
};

/** Same API as the design's router Link, mapped onto Next.js routes under /{lang}. */
export function Link({ to, hash, search, ...rest }: Props) {
  const lang = useLang();
  const query = search
    ? "?" +
      new URLSearchParams(
        Object.entries(search)
          .filter(([, v]) => v !== undefined)
          .map(([k, v]) => [k, String(v)]),
      ).toString()
    : "";
  return <NextLink href={`${localePath(lang, to)}${query}${hash ? `#${hash}` : ""}`} {...rest} />;
}
