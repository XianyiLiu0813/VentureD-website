import { timingSafeEqual } from "crypto";
import { clientIp } from "@/lib/rateLimit";
import { db } from "@/lib/supabase";

function passwordMatches(req: Request) {
  const expected = process.env.ADMIN_PASSWORD;
  const given = req.headers.get("x-admin-password");
  if (!expected || !given) return false;
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

const FAIL_LIMIT = 10;
const FAIL_WINDOW = 900;

async function failures(req: Request, fn: "rate_limit_hit" | "rate_limit_peek") {
  const res = await db(`rpc/${fn}`, { method: "POST", body: JSON.stringify({ p_key: `adminfail:${clientIp(req)}`, p_window_seconds: FAIL_WINDOW }) });
  return res.ok ? Number(await res.json()) : 0;
}

/** Returns an error response when the request is not from an organizer, or null when it is. */
export async function requireAdmin(req: Request): Promise<Response | null> {
  if ((await failures(req, "rate_limit_peek")) >= FAIL_LIMIT) {
    return Response.json({ error: "LOCKED_OUT" }, { status: 429 });
  }
  if (passwordMatches(req)) return null;
  await failures(req, "rate_limit_hit");
  return Response.json({ error: "UNAUTHORIZED" }, { status: 401 });
}
