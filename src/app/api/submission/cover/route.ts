import { storage } from "@/lib/supabase";
import { getPhase } from "@/lib/settings";
import { loadContext } from "@/lib/submission";
import { badCodeBlocked, recordBadCode, tooMany } from "@/lib/rateLimit";

const TYPES: Record<string, string> = { "image/webp": "webp", "image/jpeg": "jpg", "image/png": "png" };

export async function POST(req: Request) {
  const form = await req.formData().catch(() => null);
  const [ctx, phase, blocked] = await Promise.all([loadContext(form?.get("code")), getPhase(), badCodeBlocked(req)]);
  if (blocked) return tooMany();
  if (!ctx) {
    await recordBadCode(req);
    return Response.json({ error: "INVALID_CODE" }, { status: 404 });
  }
  if (!ctx.team) return Response.json({ error: "NOT_IN_TEAM" }, { status: 409 });
  const teamId = ctx.team.id;
  if (!phase.open || phase.closed) return Response.json({ error: phase.closed ? "CLOSED" : "NOT_OPEN" }, { status: 403 });

  const file = form?.get("file");
  if (!(file instanceof File) || !TYPES[file.type]) return Response.json({ error: "INVALID_FILE" }, { status: 400 });
  if (file.size > 3 * 1024 * 1024) return Response.json({ error: "TOO_LARGE" }, { status: 400 });

  const path = `covers/${teamId}/${Date.now()}.${TYPES[file.type]}`;
  const res = await storage(`submissions/${path}`, { method: "POST", headers: { "Content-Type": file.type }, body: await file.arrayBuffer() });
  if (!res.ok) {
    console.error("cover upload failed", res.status, await res.text());
    return Response.json({ error: "SERVER" }, { status: 500 });
  }
  return Response.json({ path, url: `/api/files/${path}` });
}
