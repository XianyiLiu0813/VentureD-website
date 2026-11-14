import { getPhase } from "@/lib/settings";
import { maskName, rows } from "@/lib/team";
import { coverUrl } from "@/lib/submission";

export const dynamic = "force-dynamic";

type Row = {
  team_id: string;
  title: string;
  track: string | null;
  tagline: string;
  description: string;
  built_with: string | null;
  video_url: string | null;
  demo_url: string | null;
  repo_url: string | null;
  deck_url: string | null;
  deck_path: string | null;
  cover_path: string | null;
  award: string | null;
  submitted_at: string;
  teams: { name: string; team_members: { registrations: { name: string; role: string | null } }[] } | null;
};

export async function GET() {
  const phase = await getPhase();
  const headers = { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" };
  if (!phase.galleryOpen) return Response.json({ open: false, projects: [] }, { headers });

  const list = await rows<Row>(
    "submissions?status=eq.submitted&hidden=eq.false&select=team_id,title,track,tagline,description,built_with,video_url,demo_url,repo_url,deck_url,deck_path,cover_path,award,submitted_at,teams(name,team_members(registrations(name,role)))"
  );

  const projects = list
    .map((s) => ({
      id: s.team_id,
      title: s.title,
      track: s.track,
      tagline: s.tagline,
      description: s.description,
      builtWith: s.built_with,
      videoUrl: s.video_url,
      demoUrl: s.demo_url,
      repoUrl: s.repo_url,
      deckUrl: s.deck_path ? `/api/files/${s.deck_path}` : s.deck_url,
      coverUrl: coverUrl(s.cover_path),
      award: s.award,
      teamName: s.teams?.name ?? "",
      members: (s.teams?.team_members ?? []).map((m) => ({ name: maskName(m.registrations.name), role: m.registrations.role })),
    }))
    .sort((a, b) => Number(!!b.award) - Number(!!a.award) || a.title.localeCompare(b.title, "zh"));

  return Response.json({ open: true, projects }, { headers });
}
