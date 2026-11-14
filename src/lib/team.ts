import { db } from "@/lib/supabase";
import { normalizeCode } from "@/lib/codes";

type MemberFields = { id: string; name: string; identity: string; role: string | null; attendance: string | null; skills: string[]; wechat: string; intro: string | null; problem: string | null };
export type Member = MemberFields & { isLeader: boolean };
export type Team = { id: string; code: string; name: string; lookingFor: string | null; leaderId: string; members: Member[] };

export const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

export async function rows<T>(path: string): Promise<T[]> {
  const res = await db(path);
  if (!res.ok) throw new Error(`db ${res.status}: ${await res.text()}`);
  return res.json();
}

export async function findRegistration(code: unknown) {
  const c = normalizeCode(code);
  if (!/^VD-[A-Z0-9]{5}$/.test(c)) return null;
  const [reg] = await rows<{ id: string; name: string; code: string; identity: string; role: string | null; attendance: string | null }>(`registrations?code=eq.${c}&select=id,name,code,identity,role,attendance`);
  return reg ?? null;
}

export async function teamIdOf(registrationId: string) {
  const [m] = await rows<{ team_id: string }>(`team_members?registration_id=eq.${registrationId}&select=team_id`);
  return m?.team_id ?? null;
}

type TeamRow = {
  id: string;
  code: string;
  name: string;
  looking_for: string | null;
  leader_id: string;
  team_members: { joined_at: string; registrations: MemberFields }[];
};

export async function loadTeam(teamId: string): Promise<Team | null> {
  const [t] = await rows<TeamRow>(
    `teams?id=eq.${teamId}&select=id,code,name,looking_for,leader_id,team_members(joined_at,registrations(id,name,identity,role,attendance,skills,wechat,intro,problem))`
  );
  if (!t) return null;
  const members = [...t.team_members]
    .sort((a, b) => a.joined_at.localeCompare(b.joined_at))
    .map((m) => ({ ...m.registrations, isLeader: m.registrations.id === t.leader_id }));
  return { id: t.id, code: t.code, name: t.name, lookingFor: t.looking_for, leaderId: t.leader_id, members };
}

export function maskName(name: string) {
  const n = name.trim();
  if (/^[一-鿿]/.test(n)) return `${n[0]}同学`;
  return n.split(/\s+/)[0];
}

export function onsiteCount(members: { attendance: string | null }[]) {
  return members.filter((m) => m.attendance === "full").length;
}
