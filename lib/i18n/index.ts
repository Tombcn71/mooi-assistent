import { en } from "./en";
import { es, type Dict } from "./es";

export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "es";

export const localeLabels: Record<Locale, string> = { es: "Español", en: "English" };
export const speechLocales: Record<Locale, string> = { es: "es-ES", en: "en-US" };

const dictionaries: Record<Locale, Dict> = { es, en };

export const hasLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);
export const getDictionary = (locale: Locale): Dict => dictionaries[locale];
export type { Dict };
