import { db } from "@/lib/supabase";
import { makeCode } from "@/lib/codes";
import { ATTENDANCE, CREWS, GOALS, IDENTITIES, MAX_GOALS, ROLES, SKILLS } from "@/lib/hackathon";
import { pick, pickMany, text } from "@/lib/validate";
import { overLimit, tooMany } from "@/lib/rateLimit";

export async function POST(req: Request) {
  if (await overLimit(req, "register", 20, 600)) return tooMany();
  const body = await req.json().catch(() => null);
  if (!body || body.website) return Response.json({ error: "INVALID" }, { status: 400 });

  const name = text(body.name, 40);
  const wechat = text(body.wechat, 60);
  const phone = text(body.phone, 30).replace(/[\s()-]/g, "");
  const organization = text(body.organization, 80);
  const identity = pick(body.identity, IDENTITIES);
  const role = pick(body.role, ROLES);
  const crew = pick(body.crew, CREWS);
  const attendance = pick(body.attendance, ATTENDANCE);
  const age = Number(body.age);
  const goals = pickMany(body.goals, GOALS);
  const consents = Array.isArray(body.consents) ? body.consents : [];
  const needsGuardian = age < 18;

  if (!name || !wechat || !organization || !identity || !role || !crew || !attendance) return Response.json({ error: "MISSING_FIELDS" }, { status: 400 });
  if (!Number.isInteger(age) || age < 8 || age > 99) return Response.json({ error: "INVALID_AGE" }, { status: 400 });
  if (!/^\+?\d{6,15}$/.test(phone)) return Response.json({ error: "INVALID_PHONE" }, { status: 400 });
  if (goals.length === 0 || goals.length > MAX_GOALS) return Response.json({ error: "INVALID_GOALS" }, { status: 400 });
  for (const c of ["truthful", "data_use", "rules", "onsite_rule", ...(needsGuardian ? ["guardian"] : [])]) {
    if (!consents.includes(c)) return Response.json({ error: "MISSING_CONSENT" }, { status: 400 });
  }

  const showInSquare = Boolean(body.showInSquare);
  const row = {
    name,
    wechat,
    phone,
    age,
    identity,
    identity_other: identity === "other" ? text(body.identityOther, 40) || null : null,
    organization,
    major: text(body.major, 80) || null,
    role,
    crew,
    attendance,
    has_team: crew !== "solo",
    skills: pickMany(body.skills, SKILLS),
    skills_other: pickMany(body.skills, SKILLS).includes("other") ? text(body.skillsOther, 60) || null : null,
    goals,
    goals_other: goals.includes("other") ? text(body.goalsOther, 80) || null : null,
    problem: text(body.problem, 600) || null,
    intro: text(body.intro, 200) || null,
    show_in_square: showInSquare,
    show_wechat: showInSquare && Boolean(body.showWechat),
    consented_at: new Date().toISOString(),
  };

  for (let attempt = 0; attempt < 5; attempt++) {
    const code = makeCode("VD", 5);
    const res = await db("registrations", {
      method: "POST",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({ ...row, code }),
    });
    if (res.ok) return Response.json({ code });

    const err = await res.json().catch(() => ({}));
    if (res.status === 409 && String(err.message ?? "").includes("phone")) {
      return Response.json({ error: "PHONE_TAKEN" }, { status: 409 });
    }
    if (res.status !== 409) {
      console.error("register failed", res.status, err);
      return Response.json({ error: "SERVER" }, { status: 500 });
    }
  }
  return Response.json({ error: "SERVER" }, { status: 500 });
}
