import { NextResponse, type NextRequest } from "next/server";
import { clerkMiddleware } from "@clerk/nextjs/server";

// Klerk IA is Spanish only and Spanish has no prefix in its address (/precios).
// Internally every page lives under /[lang], so every address is rewritten to /es.
// Clerk runs first on every request: the dashboard is for signed-in users only.
const defaultLocale = "es";

// Without Clerk keys (a fresh checkout) the site still runs; only the dashboard stays closed.
const clerkReady = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY && process.env.CLERK_SECRET_KEY);

type Auth = () => Promise<{ userId: string | null }>;

async function handle(auth: Auth, request: NextRequest) {
  const { pathname } = request.nextUrl;

  // API routes (Stripe, chat, ...) get Clerk's session but no language handling.
  if (pathname.startsWith("/api")) return NextResponse.next();

  const first = pathname.split("/")[1];

  // /es/precios -> /precios. Old /en and /nl addresses go to the Spanish page as well.
  if (first === defaultLocale || first === "en" || first === "nl") {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(first.length + 1) || "/";
    return NextResponse.redirect(url);
  }

  if (pathname === "/dashboard" || pathname.startsWith("/dashboard/")) {
    const { userId } = await auth();
    if (!userId) {
      const signUp = request.nextUrl.clone();
      signUp.pathname = "/registro";
      signUp.search = "";
      signUp.searchParams.set("redirect_url", request.nextUrl.pathname + request.nextUrl.search);
      return NextResponse.redirect(signUp);
    }
  }

  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export default clerkReady
  ? clerkMiddleware((auth, request) => handle(auth, request))
  : (request: NextRequest) => handle(async () => ({ userId: null }), request);

export const config = {
  // Not for Next's own files, the short demo links (/d/...), the embedded widget (/embed/...) and files with an extension; the API does get Clerk.
  matcher: ["/((?!_next|d/|embed/|.*\\..*).*)", "/(api|trpc)(.*)"],
};
