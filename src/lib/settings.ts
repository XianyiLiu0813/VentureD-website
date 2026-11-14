import { db } from "@/lib/supabase";
import { EVENT_START, SUBMISSION_DEADLINE, TEAM_LOCK } from "@/lib/hackathon";

export type Phase = { open: boolean; closed: boolean; deadline: string; galleryOpen: boolean; teamsLocked: boolean; teamLockAt: string };

// Settings change rarely; a short per-instance cache saves a database round trip on every request.
const CACHE_MS = 5_000;
let cache: { at: number; value: Record<string, unknown> } | null = null;

async function readSettings(): Promise<Record<string, unknown>> {
  if (cache && Date.now() - cache.at < CACHE_MS) return cache.value;
  const res = await db("settings?select=key,value");
  if (!res.ok) throw new Error(`settings ${res.status}`);
  const list: { key: string; value: unknown }[] = await res.json();
  cache = { at: Date.now(), value: Object.fromEntries(list.map((s) => [s.key, s.value])) };
  return cache.value;
}

function dateSetting(v: unknown) {
  const d = typeof v === "string" ? new Date(v) : null;
  return d && !isNaN(d.getTime()) ? d : null;
}

export async function getPhase(): Promise<Phase> {
  const s = await readSettings();
  const deadline = dateSetting(s.submission_deadline) ?? SUBMISSION_DEADLINE;
  const teamLock = dateSetting(s.team_lock_at) ?? TEAM_LOCK;
  const now = Date.now();
  return {
    open: s.submissions_open === true || now >= EVENT_START.getTime(),
    closed: now > deadline.getTime(),
    deadline: deadline.toISOString(),
    galleryOpen: s.gallery_open === true,
    teamsLocked: now >= teamLock.getTime(),
    teamLockAt: teamLock.toISOString(),
  };
}

export async function setSetting(key: string, value: unknown) {
  const res = await db("settings", {
    method: "POST",
    headers: { Prefer: "resolution=merge-duplicates" },
    body: JSON.stringify({ key, value }),
  });
  if (!res.ok) throw new Error(`setSetting ${res.status}`);
  cache = null;
}

export async function clearSetting(key: string) {
  const res = await db(`settings?key=eq.${key}`, { method: "DELETE" });
  if (!res.ok) throw new Error(`clearSetting ${res.status}`);
  cache = null;
}
