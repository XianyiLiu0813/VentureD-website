import { db, signedDownloadUrl } from "@/lib/supabase";
import { isAdmin } from "@/lib/admin";
import { getPhase, setSetting } from "@/lib/settings";
import { UUID, rows } from "@/lib/team";
import { text } from "@/lib/validate";

const unauthorized = () => Response.json({ error: "UNAUTHORIZED" }, { status: 401 });

export async function GET(req: Request) {
  if (!isAdmin(req)) return unauthorized();
  const [phase, teams] = await Promise.all([
    getPhase(),
    rows(
      "teams?select=id,code,name,team_members(registrations(name,attendance)),submissions(title,track,tagline,description,built_with,video_url,demo_url,repo_url,deck_url,deck_path,cover_path,status,submitted_at,updated_at,award,hidden)&order=created_at.asc"
    ),
  ]);
  return Response.json({ phase, teams });
}

export async function POST(req: Request) {
  if (!isAdmin(req)) return unauthorized();
  const body = await req.json().catch(() => null);
  if (!body) return Response.json({ error: "INVALID" }, { status: 400 });

  if (body.action === "setting") {
    const key = String(body.key);
    if (key === "submissions_open" || key === "gallery_open") await setSetting(key, body.value === true);
    else if (key === "submission_deadline") {
      const d = body.value ? new Date(String(body.value)) : null;
      if (d && isNaN(d.getTime())) return Response.json({ error: "INVALID_DATE" }, { status: 400 });
      if (d) await setSetting(key, d.toISOString());
      else await db("settings?key=eq.submission_deadline", { method: "DELETE" });
    } else return Response.json({ error: "INVALID" }, { status: 400 });
    return Response.json({ phase: await getPhase() });
  }

  if (body.action === "export") {
    type ExportRow = {
      team_id: string; title: string | null; track: string | null; tagline: string | null; description: string | null; built_with: string | null;
      video_url: string | null; demo_url: string | null; repo_url: string | null; deck_url: string | null; deck_path: string | null; cover_path: string | null;
      status: string; submitted_at: string | null; updated_at: string; award: string | null;
      teams: { code: string; name: string; team_members: { registrations: { name: string; wechat: string; phone: string; organization: string } }[] } | null;
    };
    const status = body.includeDrafts ? "" : "&status=eq.submitted";
    const list = await rows<ExportRow>(
      `submissions?select=team_id,title,track,tagline,description,built_with,video_url,demo_url,repo_url,deck_url,deck_path,cover_path,status,submitted_at,updated_at,award,teams(code,name,team_members(registrations(name,wechat,phone,organization)))${status}`
    );
    const projects = await Promise.all(list.map(async (s) => ({
      ...s,
      deckFile: s.deck_path ? await signedDownloadUrl(`submissions/${s.deck_path}`, 3600) : null,
      coverFile: s.cover_path ? await signedDownloadUrl(`submissions/${s.cover_path}`, 3600) : null,
    })));
    return Response.json({ projects });
  }

  if (body.action === "deck_link") {
    const path = String(body.path ?? "");
    if (!/^decks\/[0-9a-f-]{36}\/\d+\.pdf$/.test(path)) return Response.json({ error: "INVALID" }, { status: 400 });
    const url = await signedDownloadUrl(`submissions/${path}`, 600);
    return url ? Response.json({ url }) : Response.json({ error: "NOT_FOUND" }, { status: 404 });
  }

  if (body.action === "moderate") {
    const teamId = String(body.teamId ?? "");
    if (!UUID.test(teamId)) return Response.json({ error: "INVALID" }, { status: 400 });
    const res = await db(`submissions?team_id=eq.${teamId}`, {
      method: "PATCH",
      body: JSON.stringify({ award: text(body.award, 40) || null, hidden: body.hidden === true }),
    });
    if (!res.ok) return Response.json({ error: "SERVER" }, { status: 500 });
    return Response.json({ ok: true });
  }

  return Response.json({ error: "INVALID" }, { status: 400 });
}
