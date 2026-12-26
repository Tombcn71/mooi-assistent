import { Suspense } from "react";
import { getAssistantByKey, knowledgeFor } from "@/lib/assistants";
import { getAccount, hasAccess } from "@/lib/billing/accounts";
import { EmbedChat } from "@/components/landing/embed-chat";
import { getDictionary } from "@/lib/i18n";

async function Embed({ params, searchParams }: { params: PageProps<"/embed/[key]">["params"]; searchParams: PageProps<"/embed/[key]">["searchParams"] }) {
  const { key } = await params;
  const q = await searchParams;
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
  const assistant = await getAssistantByKey(key);
  if (!assistant) return null;
  // The widget only shows while the owner's trial or subscription is running.
  if (!hasAccess(await getAccount(assistant.userId))) return null;

  // The script tag can choose the corner (data-position); otherwise the dashboard setting counts.
  const p = one(q.p);
  const side = p === "left" || p === "right" ? p : assistant.position;
  const device = one(q.m) === "mobile" ? "mobile" : "desktop";
  const { data } = assistant;
  return (
    <EmbedChat
      data={{ ...data, knowledge: await knowledgeFor(assistant) }}
      assistantKey={assistant.key}
      assistantName={assistant.assistantName}
      side={side}
      device={device}
      labels={getDictionary("es").demo.chat}
    />
  );
}

export default function EmbedPage(props: PageProps<"/embed/[key]">) {
  return (
    <Suspense>
      <Embed params={props.params} searchParams={props.searchParams} />
    </Suspense>
  );
}
