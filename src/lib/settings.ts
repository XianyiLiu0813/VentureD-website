import { db } from "@/lib/supabase";
import { EVENT_START, SUBMISSION_DEADLINE } from "@/lib/hackathon";

export type Phase = { open: boolean; closed: boolean; deadline: string; galleryOpen: boolean };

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

export async function getPhase(): Promise<Phase> {
  const s = await readSettings();
  const override = typeof s.submission_deadline === "string" ? new Date(s.submission_deadline) : null;
  const deadline = override && !isNaN(override.getTime()) ? override : SUBMISSION_DEADLINE;
  const now = Date.now();
  return {
    open: s.submissions_open === true || now >= EVENT_START.getTime(),
    closed: now > deadline.getTime(),
    deadline: deadline.toISOString(),
    galleryOpen: s.gallery_open === true,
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
