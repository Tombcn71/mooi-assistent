"use client";

import { Link } from "./link";
import { ArrowLeft } from "lucide-react";
import { SignIn, SignUp } from "@clerk/nextjs";
import type { Locale } from "@/lib/i18n";
import { localePath } from "@/lib/i18n/path";

// Clerk's forms in the colours of the site.
const appearance = {
  variables: { colorPrimary: "#14402f", borderRadius: "0.75rem", fontFamily: "inherit" },
  elements: { rootBox: "w-full", cardBox: "w-full shadow-none", card: "shadow-none border border-black/10 w-full", header: "hidden!" },
};

export function AccountPreview({ mode, lang }: { mode: "login" | "signup"; lang: Locale }) {
  return (
    <div className="site-shell">
      <main className="account-page container">
        <Link to="/" className="text-link">
          <ArrowLeft size={15} />
          Volver a Klerk IA
        </Link>
        <div className="account-grid account-single">
          <div>
            <h1>
              {mode === "login" ? (
                <>
                  Hola de <em>nuevo.</em>
                </>
              ) : (
                <>
                  Encantado, soy <em>Klerk.</em>
                </>
              )}
            </h1>
            {mode === "signup" && <p className="account-lead">Pruébalo 14 días gratis. Cancela cuando quieras.</p>}
            <div className="account-clerk">
              {!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY ? (
                <p className="hero-description">El acceso todavía no está configurado aquí.</p>
              ) : mode === "login" ? (
                <SignIn
                  routing="path"
                  path={localePath(lang, "/acceder")}
                  signUpUrl={localePath(lang, "/registro")}
                  fallbackRedirectUrl={localePath(lang, "/dashboard")}
                  appearance={appearance}
                />
              ) : (
                <SignUp
                  routing="path"
                  path={localePath(lang, "/registro")}
                  signInUrl={localePath(lang, "/acceder")}
                  fallbackRedirectUrl={localePath(lang, "/dashboard")}
                  appearance={appearance}
                />
              )}
            </div>
            {mode === "signup" && (
              <p className="account-legal">
                Al registrarte aceptas nuestras <Link to="/condiciones">condiciones</Link> y nuestra{" "}
                <Link to="/privacidad">política de privacidad</Link>.
              </p>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
