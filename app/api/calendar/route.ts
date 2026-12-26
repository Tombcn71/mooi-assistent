import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { cleanSettings, deleteConnection, getConnection, saveSettings } from "@/lib/calendar/store";
import { configured } from "@/lib/calendar/providers";

const view = async (userId: string) => {
  const c = await getConnection(userId);
  return {
    connection: c && { provider: c.provider, account: c.account, settings: c.settings },
    available: { google: configured("google"), microsoft: configured("microsoft") },
  };
};

export async function GET() {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "auth" }, { status: 401 });
  return NextResponse.json(await view(userId));
}

export async function PATCH(request: Request) {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "auth" }, { status: 401 });
  const settings = cleanSettings(await request.json().catch(() => null));
  if (!settings) return NextResponse.json({ error: "invalid" }, { status: 400 });
  await saveSettings(userId, settings);
  return NextResponse.json(await view(userId));
}

export async function DELETE() {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "auth" }, { status: 401 });
  await deleteConnection(userId);
  return NextResponse.json(await view(userId));
}
