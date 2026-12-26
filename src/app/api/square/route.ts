import { maskName, onsiteCount, rows } from "@/lib/team";

export const dynamic = "force-dynamic";

type PersonRow = {
  id: string;
  name: string;
  role: string | null;
  crew: string | null;
  attendance: string | null;
  major: string | null;
  skills: string[];
  skills_other: string | null;
  intro: string | null;
  problem: string | null;
  show_wechat: boolean;
  // one-to-one (registration_id is unique), so PostgREST returns an object or null
  team_members: { team_id: string } | null;
};

type TeamRow = {
  id: string;
  name: string;
  looking_for: string | null;
  leader_id: string;
  created_at: string;
  team_members: { registrations: { id: string; name: string; role: string | null; attendance: string | null; skills: string[]; show_wechat: boolean } }[];
};

export async function GET() {
  const [registered, people, teams] = await Promise.all([
    rows<{ id: string }>("registrations?select=id"),
    rows<PersonRow>(
      "registrations?show_in_square=eq.true&select=id,name,role,crew,attendance,major,skills,skills_other,intro,problem,show_wechat,team_members(team_id)&order=created_at.desc"
    ),
    rows<TeamRow>(
      "teams?select=id,name,looking_for,leader_id,created_at,team_members(registrations(id,name,role,attendance,skills,show_wechat))&order=created_at.desc"
    ),
  ]);

  return Response.json({
    stats: { registered: registered.length, teams: teams.length },
    people: people
      .filter((p) => !p.team_members)
      .map((p) => ({
        id: p.id,
        name: maskName(p.name),
        role: p.role,
        crew: p.crew,
        attendance: p.attendance,
        major: p.major,
        skills: p.skills,
        skillsOther: p.skills_other,
        intro: p.intro,
        problem: p.problem,
        canContact: p.show_wechat,
      })),
    teams: teams
      .filter((t) => t.team_members.length < 3)
      .map((t) => {
        const leader = t.team_members.find((m) => m.registrations.id === t.leader_id)?.registrations;
        return {
          id: t.id,
          name: t.name,
          lookingFor: t.looking_for,
          leaderId: t.leader_id,
          canContact: Boolean(leader?.show_wechat),
          onsite: onsiteCount(t.team_members.map((m) => m.registrations)),
          members: t.team_members.map((m) => ({ name: maskName(m.registrations.name), role: m.registrations.role, attendance: m.registrations.attendance, skills: m.registrations.skills })),
        };
      }),
  });
}
