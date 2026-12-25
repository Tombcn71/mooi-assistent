// Best-effort, per-instance limiter. Serverless instances don't share memory, so this only
// blunts casual abuse; set DEMO_ACCESS_CODE-style protection before wide public launch.
const hits = new Map<string, number[]>();

export function rateLimit(key: string, limit: number, windowMs = 3_600_000): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= limit) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) for (const k of hits.keys()) if (!(hits.get(k)?.length)) hits.delete(k);
  return true;
}

export function clientIp(request: Request): string {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
}
