import { NextResponse } from "next/server";
import { getAssistantByKey, knowledgeFor } from "@/lib/assistants";
import { getConnection, type CalendarConnection } from "@/lib/calendar/store";
import { answer, type ChatTurn } from "@/lib/demo/claude";
import { clientIp, rateLimit } from "@/lib/demo/rate-limit";

export const maxDuration = 60;

export async function POST(request: Request) {
  if (!rateLimit(`chat:${clientIp(request)}`, 120)) return NextResponse.json({ error: "rate" }, { status: 429 });

  const body = (await request.json().catch(() => null)) as {
    name?: unknown;
    assistant?: unknown;
    knowledge?: unknown;
    messages?: unknown;
    kind?: unknown;
    key?: unknown;
  } | null;
  let name = typeof body?.name === "string" ? body.name.slice(0, 80) : "";
  let assistant = typeof body?.assistant === "string" ? body.assistant.trim().slice(0, 40) : "";
  let knowledge = typeof body?.knowledge === "string" ? body.knowledge.slice(0, 30000) : "";
  // On a customer's website the server decides what Klerk knows and where requests go; the browser decides nothing.
  let notifyTo: string | undefined;
  let calendar: CalendarConnection | null = null;
  let ownerId: string | undefined;
  if (typeof body?.key === "string") {
    const owned = await getAssistantByKey(body.key);
    if (!owned) return NextResponse.json({ error: "invalid" }, { status: 400 });
    name = owned.data.site.name;
    assistant = owned.assistantName;
    knowledge = (await knowledgeFor(owned)).slice(0, 60000);
    notifyTo = owned.notifyEmail || undefined;
    calendar = await getConnection(owned.userId);
    ownerId = owned.userId;
  }
  const raw = Array.isArray(body?.messages) ? body.messages.slice(-30) : [];
  const turns: ChatTurn[] = raw
    .filter((m): m is ChatTurn => (m?.role === "user" || m?.role === "assistant") && typeof m?.content === "string")
    .map((m) => ({ role: m.role, content: m.content.slice(0, 600) }));

  // A long conversation is cut from the front; it must still start with the customer.
  while (turns.length > 0 && turns[0].role !== "user") turns.shift();

  if (!name || !knowledge || turns.length === 0 || turns[turns.length - 1].role !== "user") {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  try {
    const { text: raw, appointment } = await answer(name, knowledge, turns, body?.kind === "self" ? "self" : "demo", assistant, notifyTo, typeof body?.key === "string", calendar, ownerId);
    // A closing line "OPCIONES: a | b | c" becomes tappable choices instead of text.
    const m = raw.match(/\n?\s*(?:OPCIONES|OPTIES|OPTIONS)\s*:\s*(.+)\s*$/i);
    const choices = m
      ? m[1].split("|").map((c) => c.trim().replace(/[.`]+$/g, "")).filter((c) => c && c.length <= 40).slice(0, 7)
      : [];
    return NextResponse.json({ text: m ? raw.slice(0, m.index).trim() : raw, choices, appointment });
  } catch (e) {
    console.error("demo chat failed", e);
    return NextResponse.json({ error: "server" }, { status: 502 });
  }
}
