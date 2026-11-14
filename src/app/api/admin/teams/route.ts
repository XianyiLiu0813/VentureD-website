import { isAdmin } from "@/lib/admin";
import { rows } from "@/lib/team";

export async function GET(req: Request) {
  if (!isAdmin(req)) return Response.json({ error: "UNAUTHORIZED" }, { status: 401 });
  const teams = await rows(
    "teams?select=code,name,looking_for,leader_id,created_at,team_members(joined_at,registrations(id,code,name,wechat,phone,role,attendance))&order=created_at.desc"
  );
  return Response.json(teams);
}
