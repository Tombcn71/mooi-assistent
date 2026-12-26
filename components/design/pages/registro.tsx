"use client";

import { AccountPreview } from "@/components/design/account-preview";
import type { Locale } from "@/lib/i18n";

export function Page({ lang }: { lang: Locale }) {
  return <AccountPreview mode="signup" lang={lang} />;
}
