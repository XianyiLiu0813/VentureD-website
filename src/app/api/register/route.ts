import { db } from "@/lib/supabase";
import { makeCode } from "@/lib/codes";
import { IDENTITIES, SKILLS } from "@/lib/hackathon";

function text(value: unknown, max: number) {
  return String(value ?? "").trim().slice(0, max);
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body || body.website) return Response.json({ error: "INVALID" }, { status: 400 });

  const name = text(body.name, 40);
  const wechat = text(body.wechat, 60);
  const phone = text(body.phone, 30).replace(/[\s()-]/g, "");
  const organization = text(body.organization, 80);
  const identity = text(body.identity, 20);

  if (!name || !wechat || !organization) return Response.json({ error: "MISSING_FIELDS" }, { status: 400 });
  if (!/^\+?\d{6,15}$/.test(phone)) return Response.json({ error: "INVALID_PHONE" }, { status: 400 });
  if (!IDENTITIES.some((i) => i.value === identity)) return Response.json({ error: "MISSING_FIELDS" }, { status: 400 });

  const allowedSkills: string[] = SKILLS.map((s) => s.value);
  const skills = Array.isArray(body.skills) ? body.skills.filter((s: unknown) => allowedSkills.includes(String(s))) : [];
  const showInSquare = Boolean(body.showInSquare);

  const row = {
    name,
    wechat,
    phone,
    identity,
    organization,
    major: text(body.major, 80) || null,
    skills,
    has_team: Boolean(body.hasTeam),
    intro: text(body.intro, 200) || null,
    show_in_square: showInSquare,
    show_wechat: showInSquare && Boolean(body.showWechat),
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
