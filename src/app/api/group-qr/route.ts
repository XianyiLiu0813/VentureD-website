import { rows } from "@/lib/team";

export const dynamic = "force-dynamic";

export async function GET() {
  const [setting] = await rows<{ value: string }>("settings?key=eq.group_qr_updated_at&select=value");
  return Response.json({ updatedAt: setting?.value ?? null });
}
