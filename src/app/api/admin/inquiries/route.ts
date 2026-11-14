import { db } from "@/lib/supabase";
import { requireAdmin } from "@/lib/admin";
import { UUID, rows } from "@/lib/team";

export async function GET(req: Request) {
  const denied = await requireAdmin(req);
  if (denied) return denied;
  return Response.json(await rows("inquiries?select=*&order=created_at.desc"));
}

export async function POST(req: Request) {
  const denied = await requireAdmin(req);
  if (denied) return denied;
  const body = await req.json().catch(() => null);
  const id = String(body?.id ?? "");
  if (!UUID.test(id)) return Response.json({ error: "INVALID" }, { status: 400 });
  const res = await db(`inquiries?id=eq.${id}`, { method: "PATCH", body: JSON.stringify({ handled: body.handled === true }) });
  return res.ok ? Response.json({ ok: true }) : Response.json({ error: "SERVER" }, { status: 500 });
}
