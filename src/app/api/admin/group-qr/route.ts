import { db, storage } from "@/lib/supabase";
import { isAdmin } from "@/lib/admin";

const TYPES = ["image/png", "image/jpeg", "image/webp"];

export async function POST(req: Request) {
  if (!isAdmin(req)) return Response.json({ error: "UNAUTHORIZED" }, { status: 401 });
  const form = await req.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File) || !TYPES.includes(file.type)) return Response.json({ error: "INVALID_FILE" }, { status: 400 });
  if (file.size > 3 * 1024 * 1024) return Response.json({ error: "TOO_LARGE" }, { status: 400 });

  const upload = await storage("site-assets/group-qr", {
    method: "POST",
    headers: { "Content-Type": file.type, "x-upsert": "true" },
    body: await file.arrayBuffer(),
  });
  if (!upload.ok) {
    console.error("qr upload failed", upload.status, await upload.text());
    return Response.json({ error: "SERVER" }, { status: 500 });
  }

  const updatedAt = new Date().toISOString();
  const res = await db("settings", {
    method: "POST",
    headers: { Prefer: "resolution=merge-duplicates" },
    body: JSON.stringify({ key: "group_qr_updated_at", value: updatedAt }),
  });
  if (!res.ok) return Response.json({ error: "SERVER" }, { status: 500 });
  return Response.json({ updatedAt });
}
