import { rows } from "@/lib/team";
import { normalizeCode } from "@/lib/codes";

export type Submission = {
  team_id: string;
  title: string | null;
  track: string | null;
  tagline: string | null;
  description: string | null;
  built_with: string | null;
  video_url: string | null;
  demo_url: string | null;
  repo_url: string | null;
  deck_url: string | null;
  deck_path: string | null;
  cover_path: string | null;
  status: "draft" | "submitted";
  submitted_at: string | null;
  updated_at: string;
  award: string | null;
  hidden: boolean;
  pitch_no: number | null;
};

export const SUBMISSION_COLUMNS =
  "team_id,title,track,tagline,description,built_with,video_url,demo_url,repo_url,deck_url,deck_path,cover_path,status,submitted_at,updated_at,award,hidden,pitch_no";

type ContextRow = {
  id: string;
  name: string;
  code: string;
  team_members: {
    teams: {
      id: string;
      name: string;
      team_members: { joined_at: string; registrations: { name: string; attendance: string | null } }[];
      submissions: Submission | null;
    };
  } | null;
};

// Participant, team, members and submission in a single query — this is the hot path near the deadline.
export async function loadContext(code: unknown) {
  const c = normalizeCode(code);
  if (!/^VD-[A-Z0-9]{5}$/.test(c)) return null;
  const [row] = await rows<ContextRow>(
    `registrations?code=eq.${c}&select=id,name,code,team_members(teams(id,name,team_members(joined_at,registrations(name,attendance)),submissions(${SUBMISSION_COLUMNS})))`
  );
  if (!row) return null;
  const team = row.team_members?.teams ?? null;
  return {
    me: { id: row.id, name: row.name, code: row.code },
    team: team && {
      id: team.id,
      name: team.name,
      members: [...team.team_members].sort((a, b) => a.joined_at.localeCompare(b.joined_at)).map((m) => m.registrations),
    },
    submission: team?.submissions ?? null,
  };
}

export async function loadSubmission(teamId: string) {
  const [s] = await rows<Submission>(`submissions?team_id=eq.${teamId}&select=${SUBMISSION_COLUMNS}`);
  return s ?? null;
}

export function coverUrl(path: string | null) {
  return path ? `/api/files/${path}` : null;
}

export function missingForSubmit(s: Partial<Submission>, fileCount = 0) {
  const missing: string[] = [];
  if (!s.title) missing.push("title");
  if (!s.track) missing.push("track");
  if (!s.tagline) missing.push("tagline");
  if (!s.description || s.description.length < 30) missing.push("description");
  if (!s.video_url && !s.deck_path && !s.deck_url && fileCount === 0) missing.push("media");
  return missing;
}
