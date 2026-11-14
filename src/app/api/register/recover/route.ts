import { rows } from "@/lib/team";
import { overLimit, tooMany } from "@/lib/rateLimit";

export async function POST(req: Request) {
  if (await overLimit(req, "recover", 10, 600)) return tooMany();
  const body = await req.json().catch(() => null);
  const phone = String(body?.phone ?? "").trim().replace(/[\s()-]/g, "");
  const wechat = String(body?.wechat ?? "").trim().toLowerCase();
  if (!/^\+?\d{6,15}$/.test(phone) || !wechat) return Response.json({ error: "NOT_FOUND" }, { status: 404 });

  const [reg] = await rows<{ code: string; wechat: string }>(`registrations?phone=eq.${encodeURIComponent(phone)}&select=code,wechat`);
  if (!reg || reg.wechat.trim().toLowerCase() !== wechat) return Response.json({ error: "NOT_FOUND" }, { status: 404 });
  return Response.json({ code: reg.code });
}
