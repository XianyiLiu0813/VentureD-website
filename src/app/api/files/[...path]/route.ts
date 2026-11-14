import { signedDownloadUrl, storage } from "@/lib/supabase";
import { getPhase } from "@/lib/settings";
import { findRegistration, teamIdOf } from "@/lib/team";
import { loadSubmission } from "@/lib/submission";

export async function GET(req: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const parts = (await params).path;
  const path = parts.join("/");

  // Cover paths are unguessable and never change (timestamped), so they can be cached by the CDN for a year.
  if (/^covers\/[0-9a-f-]{36}\/\d+\.(webp|jpg|png)$/.test(path)) {
    const res = await storage(`submissions/${path}`);
    if (!res.ok) return new Response("Not found", { status: 404 });
    return new Response(res.body, {
      headers: { "Content-Type": res.headers.get("content-type") ?? "image/webp", "Cache-Control": "public, max-age=31536000, immutable" },
    });
  }

  const deck = path.match(/^decks\/([0-9a-f-]{36})\/\d+\.pdf$/);
  if (deck) {
    const teamId = deck[1];
    const submission = await loadSubmission(teamId);
    if (!submission || submission.deck_path !== path) return new Response("Not found", { status: 404 });

    let allowed = false;
    const code = new URL(req.url).searchParams.get("code");
    if (code) {
      const me = await findRegistration(code);
      allowed = !!me && (await teamIdOf(me.id)) === teamId;
    }
    if (!allowed) {
      const phase = await getPhase();
      allowed = phase.galleryOpen && submission.status === "submitted" && !submission.hidden;
    }
    if (!allowed) return new Response("Forbidden", { status: 403 });

    const signed = await signedDownloadUrl(`submissions/${path}`);
    if (!signed) return new Response("Not found", { status: 404 });
    return Response.redirect(signed, 302);
  }

  return new Response("Not found", { status: 404 });
}
