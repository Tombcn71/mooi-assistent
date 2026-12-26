"use client";

import { Suspense } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Show, UserButton } from "@clerk/nextjs";
import type { Locale } from "@/lib/i18n";
import { localePath } from "@/lib/i18n/path";

/** Header buttons: "Inloggen" when signed out, "Dashboard" and the account menu when signed in. */
export function AuthActions({ lang, login }: { lang: Locale; login: string }) {
  if (!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY) {
    return (
      <Link className="login-button" href={localePath(lang, "/acceder")}>
        {login} <ArrowUpRight size={13} />
      </Link>
    );
  }
  return (
    <Suspense fallback={<span className="login-button">{login}</span>}>
      <Show when="signed-out">
        <Link className="login-button" href={localePath(lang, "/acceder")}>
          {login} <ArrowUpRight size={13} />
        </Link>
      </Show>
      <Show when="signed-in">
        <Link className="login-button" href={localePath(lang, "/dashboard")}>
          Dashboard <ArrowUpRight size={13} />
        </Link>
        <UserButton />
      </Show>
    </Suspense>
  );
}
