import { db } from "@/lib/supabase";
import { ATTENDANCE, CREWS, GOALS, MAX_GOALS, ROLES, SKILLS } from "@/lib/hackathon";
import { getPhase } from "@/lib/settings";
import { findRegistration, rows } from "@/lib/team";
import { pick, pickMany, text } from "@/lib/validate";
import { badCodeBlocked, recordBadCode, tooMany } from "@/lib/rateLimit";

const EDITABLE = "name,phone,wechat,major,role,crew,attendance,skills,skills_other,goals,goals_other,intro,problem,show_in_square,show_wechat";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const [me, blocked] = await Promise.all([findRegistration(body?.code), badCodeBlocked(req)]);
  if (blocked) return tooMany();
  if (!me) {
    await recordBadCode(req);
    return Response.json({ error: "INVALID_CODE" }, { status: 404 });
  }

  if (body.action === "get") {
    const [profile] = await rows(`registrations?id=eq.${me.id}&select=${EDITABLE}`);
    return Response.json({ profile });
  }

  if (body.action !== "update") return Response.json({ error: "INVALID" }, { status: 400 });
  if ((await getPhase()).closed) return Response.json({ error: "LOCKED" }, { status: 403 });

  const role = pick(body.role, ROLES);
  const crew = pick(body.crew, CREWS);
  const attendance = pick(body.attendance, ATTENDANCE);
  const goals = pickMany(body.goals, GOALS);
  const wechat = text(body.wechat, 60);
  const phone = text(body.phone, 30).replace(/[\s()-]/g, "");
  if (!wechat) return Response.json({ error: "MISSING_FIELDS" }, { status: 400 });
  if (!/^\+?\d{6,15}$/.test(phone)) return Response.json({ error: "INVALID_PHONE" }, { status: 400 });
  if (!role || !crew || !attendance) return Response.json({ error: "MISSING_FIELDS" }, { status: 400 });
  if (goals.length === 0 || goals.length > MAX_GOALS) return Response.json({ error: "INVALID_GOALS" }, { status: 400 });

  const showInSquare = Boolean(body.showInSquare);
  const res = await db(`registrations?id=eq.${me.id}`, {
    method: "PATCH",
    body: JSON.stringify({
      phone,
      wechat,
      major: text(body.major, 80) || null,
      role,
      crew,
      has_team: crew !== "solo",
      attendance,
      skills: pickMany(body.skills, SKILLS),
      skills_other: pickMany(body.skills, SKILLS).includes("other") ? text(body.skillsOther, 60) || null : null,
      goals,
      goals_other: goals.includes("other") ? text(body.goalsOther, 80) || null : null,
      intro: text(body.intro, 200) || null,
      problem: text(body.problem, 600) || null,
      show_in_square: showInSquare,
      show_wechat: showInSquare && Boolean(body.showWechat),
    }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    if (res.status === 409 && String(err.message ?? "").includes("phone")) return Response.json({ error: "PHONE_TAKEN" }, { status: 409 });
    return Response.json({ error: "SERVER" }, { status: 500 });
  }
  return Response.json({ ok: true });
}
