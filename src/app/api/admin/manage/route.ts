import { db, storage } from "@/lib/supabase";
import { requireAdmin } from "@/lib/admin";
import { normalizeCode } from "@/lib/codes";
import { findRegistration, loadTeam, rows, teamIdOf } from "@/lib/team";

const fail = (error: string, status = 400, extra: Record<string, unknown> = {}) => Response.json({ error, ...extra }, { status });

async function findTeam(code: unknown) {
  const c = normalizeCode(code);
  if (!/^T-[A-Z0-9]{5}$/.test(c)) return null;
  const [t] = await rows<{ id: string; name: string }>(`teams?code=eq.${c}&select=id,name`);
  return t ?? null;
}

async function hasSubmission(teamId: string) {
  return (await rows(`submissions?team_id=eq.${teamId}&select=team_id`)).length > 0;
}

/** Takes a member out of their team, handing leadership on. Refuses to empty a team (use dissolve). */
async function detach(registrationId: string) {
  const teamId = await teamIdOf(registrationId);
  if (!teamId) return null;
  const team = await loadTeam(teamId);
  if (!team) return null;
  const others = team.members.filter((m) => m.id !== registrationId);
  if (others.length === 0) return fail("LAST_MEMBER", 409, { team: team.name });
  if (team.leaderId === registrationId) {
    const res = await db(`teams?id=eq.${team.id}`, { method: "PATCH", body: JSON.stringify({ leader_id: others[0].id }) });
    if (!res.ok) return fail("SERVER", 500);
  }
  const res = await db(`team_members?team_id=eq.${team.id}&registration_id=eq.${registrationId}`, { method: "DELETE" });
  return res.ok ? null : fail("SERVER", 500);
}

async function deleteTeamFiles(teamId: string) {
  const paths: string[] = [];
  for (const prefix of [`covers/${teamId}`, `decks/${teamId}`]) {
    const res = await storage("list/submissions", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prefix, limit: 1000 }) });
    if (res.ok) for (const o of (await res.json()) as { name: string }[]) paths.push(`${prefix}/${o.name}`);
  }
  if (paths.length) await storage("submissions", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prefixes: paths }) });
}

export async function POST(req: Request) {
  const denied = await requireAdmin(req);
  if (denied) return denied;
  const body = await req.json().catch(() => null);
  if (!body) return fail("INVALID");

  if (body.action === "delete_registration") {
    const reg = await findRegistration(body.code);
    if (!reg) return fail("NOT_FOUND", 404);
    const teamId = await teamIdOf(reg.id);
    if (teamId) {
      const team = await loadTeam(teamId);
      if (team && team.members.length === 1) {
        if (await hasSubmission(teamId)) return fail("TEAM_HAS_SUBMISSION", 409, { team: team.name });
        await db(`teams?id=eq.${teamId}`, { method: "DELETE" });
      } else {
        const err = await detach(reg.id);
        if (err) return err;
      }
    }
    const res = await db(`registrations?id=eq.${reg.id}`, { method: "DELETE" });
    return res.ok ? Response.json({ ok: true }) : fail("SERVER", 500);
  }

  if (body.action === "remove_member") {
    const reg = await findRegistration(body.memberCode);
    if (!reg) return fail("NOT_FOUND", 404);
    const err = await detach(reg.id);
    return err ?? Response.json({ ok: true });
  }

  if (body.action === "add_member") {
    const [team, reg] = await Promise.all([findTeam(body.teamCode), findRegistration(body.memberCode)]);
    if (!team || !reg) return fail("NOT_FOUND", 404);
    const current = await teamIdOf(reg.id);
    if (current) {
      const [t] = await rows<{ name: string }>(`teams?id=eq.${current}&select=name`);
      return fail("ALREADY_IN_TEAM", 409, { team: t?.name });
    }
    const res = await db("team_members", { method: "POST", body: JSON.stringify({ team_id: team.id, registration_id: reg.id }) });
    if (res.ok) return Response.json({ ok: true });
    return (await res.text()).includes("TEAM_FULL") ? fail("TEAM_FULL", 409) : fail("SERVER", 500);
  }

  if (body.action === "dissolve_team") {
    const team = await findTeam(body.teamCode);
    if (!team) return fail("NOT_FOUND", 404);
    await deleteTeamFiles(team.id);
    const res = await db(`teams?id=eq.${team.id}`, { method: "DELETE" });
    return res.ok ? Response.json({ ok: true }) : fail("SERVER", 500);
  }

  return fail("INVALID");
}
