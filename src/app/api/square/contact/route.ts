import { UUID, findRegistration, rows } from "@/lib/team";
import { badCodeBlocked, overLimit, recordBadCode, tooMany } from "@/lib/rateLimit";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const [me, blocked, flooding] = await Promise.all([findRegistration(body?.code), badCodeBlocked(req), overLimit(req, "contact", 60, 600)]);
  if (blocked || flooding) return tooMany();
  if (!me) {
    await recordBadCode(req);
    return Response.json({ error: "INVALID_CODE" }, { status: 404 });
  }

  const targetId = String(body?.targetId ?? "");
  if (!UUID.test(targetId)) return Response.json({ error: "INVALID" }, { status: 400 });

  const [target] = await rows<{ wechat: string; show_wechat: boolean }>(`registrations?id=eq.${targetId}&select=wechat,show_wechat`);
  if (!target?.show_wechat) return Response.json({ error: "HIDDEN" }, { status: 403 });
  return Response.json({ wechat: target.wechat });
}
