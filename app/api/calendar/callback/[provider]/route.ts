import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { exchange } from "@/lib/calendar/providers";
import { saveConnection } from "@/lib/calendar/store";

/** Where Google or Microsoft sends the owner back to; the answer is stored (encrypted) and the owner returns to the dashboard. */
export async function GET(request: Request, ctx: { params: Promise<{ provider: string }> }) {
  const { provider } = await ctx.params;
  const url = new URL(request.url);
  const back = (flag: string) => {
    const res = NextResponse.redirect(`${url.origin}/dashboard/asistente?agenda=${flag}`);
    res.cookies.delete({ name: "klerk_cal_state", path: "/api/calendar" });
    return res;
  };
  if (provider !== "google" && provider !== "microsoft") return NextResponse.json({ error: "invalid" }, { status: 404 });
  const { userId } = await auth();
  if (!userId) return NextResponse.redirect(`${url.origin}/acceder`);
  const code = url.searchParams.get("code");
  const cookie = request.headers.get("cookie")?.match(/klerk_cal_state=([^;]+)/)?.[1];
  if (!code || !cookie || cookie !== url.searchParams.get("state")) return back("error");
  try {
    const { refreshToken, account } = await exchange(provider, code, `${url.origin}/api/calendar/callback/${provider}`);
    await saveConnection(userId, provider, account, refreshToken);
    return back("conectada");
  } catch (e) {
    console.error("calendar connect failed", e instanceof Error ? e.message : e);
    return back("error");
  }
}
