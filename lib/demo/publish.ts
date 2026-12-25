import { saveDemo } from "./store";
import type { DemoData } from "./types";

/** Store a demo and return its short link. On a local machine with DEMO_REMOTE_URL + DEMO_PUBLISH_TOKEN set,
 *  the demo is published to the live site so the link works for the prospect. */
export async function publishDemo(
  data: DemoData,
  lang: string,
  origin: string,
): Promise<{ id: string; url: string } | null> {
  const token = process.env.DEMO_PUBLISH_TOKEN;
  const remote = process.env.DEMO_REMOTE_URL;
  try {
    if (remote && token) {
      const res = await fetch(`${remote.replace(/\/$/, "")}/api/demo/share`, {
        method: "POST",
        headers: { "content-type": "application/json", "x-publish-token": token },
        body: JSON.stringify({ data, lang }),
      });
      if (!res.ok) throw new Error(`remote publish ${res.status}`);
      return (await res.json()) as { id: string; url: string };
    }
    const id = await saveDemo(data, lang);
    const base = process.env.DEMO_PUBLIC_URL?.replace(/\/$/, "") ?? origin;
    return { id, url: `${base}/d/${id}` };
  } catch (e) {
    console.error("demo publish failed", e instanceof Error ? e.message : e);
    return null;
  }
}
