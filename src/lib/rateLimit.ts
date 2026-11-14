import { db } from "@/lib/supabase";

export function clientIp(req: Request) {
  return req.headers.get("x-forwarded-for")?.split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
}

async function rpc(fn: "rate_limit_hit" | "rate_limit_peek", key: string, windowSeconds: number) {
  const res = await db(`rpc/${fn}`, { method: "POST", body: JSON.stringify({ p_key: key, p_window_seconds: windowSeconds }) });
  // Fail open: a limiter outage must never block real participants.
  if (!res.ok) return 0;
  return Number(await res.json());
}

export const tooMany = () => Response.json({ error: "RATE_LIMITED" }, { status: 429 });

/** Counts this request; returns true when the caller has gone over `limit` in the window. */
export async function overLimit(req: Request, bucket: string, limit: number, windowSeconds: number) {
  return (await rpc("rate_limit_hit", `${bucket}:${clientIp(req)}`, windowSeconds)) > limit;
}

// Wrong participant codes are the only way to probe for other people's codes, so they get their own budget.
const BAD_CODE_LIMIT = 30;
const BAD_CODE_WINDOW = 600;

export async function badCodeBlocked(req: Request) {
  return (await rpc("rate_limit_peek", `badcode:${clientIp(req)}`, BAD_CODE_WINDOW)) >= BAD_CODE_LIMIT;
}

export async function recordBadCode(req: Request) {
  await rpc("rate_limit_hit", `badcode:${clientIp(req)}`, BAD_CODE_WINDOW);
}
