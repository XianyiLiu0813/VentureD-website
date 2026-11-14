import { db } from "@/lib/supabase";
import { overLimit, tooMany } from "@/lib/rateLimit";
import { text } from "@/lib/validate";

const TYPES = ["title", "track", "ecosystem", "media", "mentor", "community", "other"];

export async function POST(req: Request) {
  if (await overLimit(req, "inquiry", 5, 600)) return tooMany();
  const body = await req.json().catch(() => null);
  if (!body || body.website) return Response.json({ error: "INVALID" }, { status: 400 });

  const name = text(body.name, 60);
  const email = text(body.email, 120);
  const wechat = text(body.wechat, 60);
  const message = text(body.message, 2000);
  if (!name || !message) return Response.json({ error: "MISSING_FIELDS" }, { status: 400 });
  if (!email && !wechat) return Response.json({ error: "MISSING_CONTACT" }, { status: 400 });
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return Response.json({ error: "INVALID_EMAIL" }, { status: 400 });

  const type = TYPES.includes(String(body.type)) ? String(body.type) : null;
  const res = await db("inquiries", {
    method: "POST",
    headers: { Prefer: "return=minimal" },
    body: JSON.stringify({ name, company: text(body.company, 100) || null, email: email || null, wechat: wechat || null, type, message }),
  });
  if (!res.ok) {
    console.error("inquiry failed", res.status, await res.text());
    return Response.json({ error: "SERVER" }, { status: 500 });
  }
  return Response.json({ ok: true });
}
