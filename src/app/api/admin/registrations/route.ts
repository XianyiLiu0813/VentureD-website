import { db } from "@/lib/supabase";
import { isAdmin } from "@/lib/admin";

export async function GET(req: Request) {
  if (!isAdmin(req)) return Response.json({ error: "UNAUTHORIZED" }, { status: 401 });
  const res = await db("registrations?select=*&order=created_at.desc");
  if (!res.ok) return Response.json({ error: "SERVER" }, { status: 500 });
  return Response.json(await res.json());
}
