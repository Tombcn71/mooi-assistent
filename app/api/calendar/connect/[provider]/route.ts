import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { authUrl, configured } from "@/lib/calendar/providers";
import type { Provider } from "@/lib/calendar/store";

/** Sends the owner to Google or Microsoft to allow access to their calendar. */
export async function GET(request: Request, ctx: { params: Promise<{ provider: string }> }) {
  const { provider } = await ctx.params;
  if (provider !== "google" && provider !== "microsoft") return NextResponse.json({ error: "invalid" }, { status: 404 });
  const { userId } = await auth();
  const origin = new URL(request.url).origin;
  if (!userId) return NextResponse.redirect(`${origin}/acceder`);
  if (!configured(provider)) return NextResponse.redirect(`${origin}/dashboard/asistente?agenda=no-disponible`);
  const state = crypto.randomUUID();
  const res = NextResponse.redirect(authUrl(provider as Provider, `${origin}/api/calendar/callback/${provider}`, state));
  res.cookies.set("klerk_cal_state", state, { httpOnly: true, secure: origin.startsWith("https"), sameSite: "lax", maxAge: 600, path: "/api/calendar" });
  return res;
}
