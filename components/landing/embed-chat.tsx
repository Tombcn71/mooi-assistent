"use client";

import { useCallback } from "react";
import type { Dict } from "@/lib/i18n";
import type { DemoData } from "@/lib/demo/types";
import { DemoChat } from "./demo-chat";
import { themeVars } from "./demo-stage";

// A question about costs never leads: information about the business comes first.
const isAboutCost = (q: string) => /tarie|prijs|prijz|kost|precio|tarifa|price|pricing|cost|fees|rates|honorar/i.test(q);

/** The assistant as it floats on a customer's website. It tells the page around it how much room it needs. */
export function EmbedChat({
  data,
  assistantName,
  assistantKey,
  side,
  device,
  labels,
}: {
  data: DemoData;
  assistantName: string;
  assistantKey: string;
  side: "left" | "right";
  device: "desktop" | "mobile";
  labels: Dict["demo"]["chat"];
}) {
  const onLayout = useCallback((state: "closed" | "bubbles" | "open") => {
    window.parent.postMessage({ klerk: true, state, side }, "*");
  }, [side]);
  return (
    <div
      ref={(el) => {
        if (el) for (const [k, v] of Object.entries(themeVars(data.brand))) el.style.setProperty(k, v);
      }}
    >
      <DemoChat
        name={data.site.name}
        assistantName={assistantName}
        assistantKey={assistantKey}
        greeting={data.greeting}
        quickReplies={[...data.quickReplies].sort((a, b) => Number(isAboutCost(a)) - Number(isAboutCost(b)))}
        knowledge={data.knowledge}
        lang="es"
        labels={labels}
        side={side}
        device={device}
        onLayout={onLayout}
      />
    </div>
  );
}
