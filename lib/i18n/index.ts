import { es, type Dict } from "./es";

// Klerk IA is Spanish only.
export const locales = ["es"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "es";

export const localeLabels: Record<Locale, string> = { es: "ES" };
export const speechLocales: Record<Locale, string> = { es: "es-ES" };

const dictionaries: Record<Locale, Dict> = { es };

export const hasLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);
export const getDictionary = (locale: Locale): Dict => dictionaries[locale];
export type { Dict };
