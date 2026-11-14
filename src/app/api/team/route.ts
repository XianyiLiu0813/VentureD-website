import { db } from "@/lib/supabase";
import { makeCode, normalizeCode } from "@/lib/codes";
import { type Phase, getPhase } from "@/lib/settings";
import { badCodeBlocked, recordBadCode, tooMany } from "@/lib/rateLimit";
import { UUID, findRegistration, loadTeam, rows, teamIdOf } from "@/lib/team";

const fail = (error: string, status = 400) => Response.json({ error }, { status });

function text(value: unknown, max: number) {
  return String(value ?? "").trim().slice(0, max);
}

type Me = { id: string; name: string; code: string; identity: string; role: string | null; attendance: string | null };

async function state(me: Me, phase: Phase) {
  const teamId = await teamIdOf(me.id);
  const team = teamId ? await loadTeam(teamId) : null;
  const hasSubmission = team ? (await rows(`submissions?team_id=eq.${team.id}&select=team_id`)).length > 0 : false;
  return Response.json({ me, team: team && { ...team, hasSubmission }, teamsLocked: phase.teamsLocked, teamLockAt: phase.teamLockAt });
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body) return fail("INVALID");

  const [me, blocked, phase] = await Promise.all([findRegistration(body.code), badCodeBlocked(req), getPhase()]);
  if (blocked) return tooMany();
  if (!me) {
    await recordBadCode(req);
    return fail("INVALID_CODE", 404);
  }

  const action = String(body.action);
  if (action === "me") return state(me, phase);
  if (phase.closed) return fail("LOCKED", 403);
  // After the lock only cosmetic edits remain; membership changes go through organizers.
  if (phase.teamsLocked && action !== "update") return fail("TEAM_LOCKED", 403);

  const teamId = await teamIdOf(me.id);

  if (action === "create") {
    if (teamId) return fail("ALREADY_IN_TEAM", 409);
    const name = text(body.name, 30);
    if (!name) return fail("MISSING_FIELDS");
    let created: { id: string } | null = null;
    for (let attempt = 0; attempt < 5 && !created; attempt++) {
      const res = await db("teams", {
        method: "POST",
        headers: { Prefer: "return=representation" },
        body: JSON.stringify({ code: makeCode("T", 5), name, leader_id: me.id, looking_for: text(body.lookingFor, 120) || null }),
      });
      if (res.ok) [created] = await res.json();
      else if (res.status !== 409) return fail("SERVER", 500);
    }
    if (!created) return fail("SERVER", 500);
    const res = await db("team_members", { method: "POST", body: JSON.stringify({ team_id: created.id, registration_id: me.id }) });
    if (!res.ok) {
      await db(`teams?id=eq.${created.id}`, { method: "DELETE" });
      return fail(res.status === 409 ? "ALREADY_IN_TEAM" : "SERVER", res.status === 409 ? 409 : 500);
    }
    return state(me, phase);
  }

  if (action === "join") {
    if (teamId) return fail("ALREADY_IN_TEAM", 409);
    const teamCode = normalizeCode(body.teamCode);
    if (!/^T-[A-Z0-9]{5}$/.test(teamCode)) return fail("INVALID_TEAM_CODE", 404);
    const [team] = await rows<{ id: string }>(`teams?code=eq.${teamCode}&select=id`);
    if (!team) return fail("INVALID_TEAM_CODE", 404);
    const res = await db("team_members", { method: "POST", body: JSON.stringify({ team_id: team.id, registration_id: me.id }) });
    if (!res.ok) {
      const err = await res.text();
      if (err.includes("TEAM_FULL")) return fail("TEAM_FULL", 409);
      if (res.status === 409) return fail("ALREADY_IN_TEAM", 409);
      return fail("SERVER", 500);
    }
    return state(me, phase);
  }

  if (!teamId) return fail("NOT_IN_TEAM", 409);
  const team = await loadTeam(teamId);
  if (!team) return fail("NOT_IN_TEAM", 409);
  const isLeader = team.leaderId === me.id;

  if (action === "update") {
    if (!isLeader) return fail("NOT_LEADER", 403);
    const name = text(body.name, 30);
    if (!name) return fail("MISSING_FIELDS");
    const res = await db(`teams?id=eq.${team.id}`, {
      method: "PATCH",
      body: JSON.stringify({ name, looking_for: text(body.lookingFor, 120) || null }),
    });
    if (!res.ok) return fail("SERVER", 500);
    return state(me, phase);
  }

  if (action === "remove") {
    if (!isLeader) return fail("NOT_LEADER", 403);
    const memberId = String(body.memberId ?? "");
    if (!UUID.test(memberId) || memberId === me.id || !team.members.some((m) => m.id === memberId)) return fail("INVALID");
    const res = await db(`team_members?team_id=eq.${team.id}&registration_id=eq.${memberId}`, { method: "DELETE" });
    if (!res.ok) return fail("SERVER", 500);
    return state(me, phase);
  }

  if (action === "leave") {
    const others = team.members.filter((m) => m.id !== me.id);
    if (others.length === 0) {
      const [submission] = await rows(`submissions?team_id=eq.${team.id}&select=team_id`);
      if (submission) return fail("TEAM_HAS_SUBMISSION", 409);
      const res = await db(`teams?id=eq.${team.id}`, { method: "DELETE" });
      if (!res.ok) return fail("SERVER", 500);
      return state(me, phase);
    }
    if (isLeader) {
      const res = await db(`teams?id=eq.${team.id}`, { method: "PATCH", body: JSON.stringify({ leader_id: others[0].id }) });
      if (!res.ok) return fail("SERVER", 500);
    }
    const res = await db(`team_members?team_id=eq.${team.id}&registration_id=eq.${me.id}`, { method: "DELETE" });
    if (!res.ok) return fail("SERVER", 500);
    return state(me, phase);
  }

  return fail("INVALID");
}
