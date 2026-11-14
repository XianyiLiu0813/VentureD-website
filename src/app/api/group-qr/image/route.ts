import { storage } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export async function GET() {
  const res = await storage("site-assets/group-qr");
  if (!res.ok) return new Response("Not found", { status: 404 });
  return new Response(res.body, {
    headers: {
      "Content-Type": res.headers.get("content-type") ?? "image/png",
      "Cache-Control": "no-store",
    },
  });
}
