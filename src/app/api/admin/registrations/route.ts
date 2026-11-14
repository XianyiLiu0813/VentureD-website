import { db } from "@/lib/supabase";
import { requireAdmin } from "@/lib/admin";

export async function GET(req: Request) {
  const denied = await requireAdmin(req);
  if (denied) return denied;
  const res = await db("registrations?select=*&order=created_at.desc");
  if (!res.ok) return Response.json({ error: "SERVER" }, { status: 500 });
  return Response.json(await res.json());
}
