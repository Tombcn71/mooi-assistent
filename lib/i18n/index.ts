import { en } from "./en";
import { es, type Dict } from "./es";
import { nl } from "./nl";

export const locales = ["es", "nl", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "es";

export const localeLabels: Record<Locale, string> = { es: "ES", nl: "NL", en: "EN" };
export const speechLocales: Record<Locale, string> = { es: "es-ES", nl: "nl-NL", en: "en-US" };

const dictionaries: Record<Locale, Dict> = { es, nl, en };

export const hasLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);
export const getDictionary = (locale: Locale): Dict => dictionaries[locale];
export type { Dict };
