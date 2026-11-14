import { maskName, rows } from "@/lib/team";

export const dynamic = "force-dynamic";

type PersonRow = {
  id: string;
  name: string;
  identity: string;
  major: string | null;
  skills: string[];
  intro: string | null;
  has_team: boolean;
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
  team_members: { registrations: { id: string; name: string; identity: string; skills: string[]; show_wechat: boolean } }[];
};

export async function GET() {
  const [registered, people, teams] = await Promise.all([
    rows<{ id: string }>("registrations?select=id"),
    rows<PersonRow>(
      "registrations?show_in_square=eq.true&select=id,name,identity,major,skills,intro,has_team,show_wechat,team_members(team_id)&order=created_at.desc"
    ),
    rows<TeamRow>(
      "teams?select=id,name,looking_for,leader_id,created_at,team_members(registrations(id,name,identity,skills,show_wechat))&order=created_at.desc"
    ),
  ]);

  return Response.json({
    stats: { registered: registered.length, teams: teams.length },
    people: people
      .filter((p) => !p.team_members)
      .map((p) => ({
        id: p.id,
        name: maskName(p.name),
        identity: p.identity,
        major: p.major,
        skills: p.skills,
        intro: p.intro,
        hasTeam: p.has_team,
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
          members: t.team_members.map((m) => ({ name: maskName(m.registrations.name), identity: m.registrations.identity, skills: m.registrations.skills })),
        };
      }),
  });
}
