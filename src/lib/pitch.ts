import { db } from "@/lib/supabase";
import { rows } from "@/lib/team";

// Pitch draw: when a team first submits, it draws a unique number from 1..(total teams). Within a
// track, teams pitch in ascending number order. The database function serialises concurrent draws.
export async function drawPitchNo(teamId: string) {
  const res = await db("rpc/draw_pitch_no", { method: "POST", body: JSON.stringify({ p_team: teamId }) });
  if (!res.ok) {
    console.error("pitch draw failed", res.status, await res.text());
    return null;
  }
  return ((await res.json()) as number | null) ?? null;
}

export async function redrawPitchNumbers() {
  const res = await db("rpc/redraw_pitch_numbers", { method: "POST", body: "{}" });
  return res.ok;
}

// Draw range (total teams) and this team's position among submitted teams in its track.
export async function pitchInfo(track: string | null, pitchNo: number) {
  const [teams, inTrack] = await Promise.all([
    rows<{ id: string }>("teams?select=id"),
    track ? rows<{ pitch_no: number }>(`submissions?track=eq.${encodeURIComponent(track)}&pitch_no=not.is.null&select=pitch_no`) : Promise.resolve([]),
  ]);
  return {
    total: Math.max(teams.length, pitchNo),
    trackPosition: inTrack.filter((s) => s.pitch_no < pitchNo).length + 1,
    trackCount: inTrack.length,
  };
}
