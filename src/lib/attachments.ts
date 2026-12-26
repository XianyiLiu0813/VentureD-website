import { signedDownloadUrl, signedUploadUrl, storage } from "@/lib/supabase";
import { MAX_ATTACHMENTS, attachmentKind } from "@/lib/hackathon";

export type Attachment = { path: string; name: string; size: number; uploadedAt: string };

// Object keys must be ASCII, so the original (often Chinese) file name is kept base64url-encoded in the key.
export const ATTACHMENT_PATH = /^files\/([0-9a-f-]{36})\/(\d+)_([A-Za-z0-9_-]+)$/;
const prefix = (teamId: string) => `files/${teamId}/`;
const decodeName = (s: string) => {
  try { return Buffer.from(s, "base64url").toString("utf8") || "file"; } catch { return "file"; }
};

export async function listAttachments(teamId: string): Promise<Attachment[]> {
  const res = await storage("list/submissions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prefix: prefix(teamId), limit: 100, sortBy: { column: "name", order: "asc" } }),
  });
  if (!res.ok) throw new Error(`list attachments ${res.status}`);
  const items: { name: string; id: string | null; created_at: string; metadata: { size?: number } | null }[] = await res.json();
  return items.flatMap((i) => {
    const path = prefix(teamId) + i.name;
    const m = path.match(ATTACHMENT_PATH);
    return i.id && m ? [{ path, name: decodeName(m[3]), size: i.metadata?.size ?? 0, uploadedAt: i.created_at }] : [];
  });
}

export async function attachmentUploadUrl(teamId: string, rawName: unknown, rawSize: unknown) {
  const name = String(rawName ?? "").replace(/[\\/\n\r\t]+/g, " ").trim().slice(-80);
  const size = Number(rawSize);
  const kind = attachmentKind(name);
  if (!kind) return { error: "FILE_TYPE" } as const;
  if (!Number.isFinite(size) || size <= 0 || size > kind.maxMB * 1024 * 1024) return { error: "FILE_TOO_LARGE", maxMB: kind.maxMB } as const;
  if ((await listAttachments(teamId)).length >= MAX_ATTACHMENTS) return { error: "TOO_MANY_FILES" } as const;
  const path = `${prefix(teamId)}${Date.now()}_${Buffer.from(name, "utf8").toString("base64url")}`;
  return { uploadUrl: await signedUploadUrl(`submissions/${path}`), path, contentType: kind.mime } as const;
}

export async function deleteAttachment(teamId: string, path: unknown) {
  const p = String(path ?? "");
  const m = p.match(ATTACHMENT_PATH);
  if (!m || m[1] !== teamId) return false;
  const res = await storage("submissions", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prefixes: [p] }) });
  return res.ok;
}

// Signed link that downloads under the original file name.
export async function attachmentLink(a: Attachment, expiresIn = 3600) {
  const signed = await signedDownloadUrl(`submissions/${a.path}`, expiresIn);
  return signed && `${signed}&download=${encodeURIComponent(a.name)}`;
}

export function attachmentFromPath(path: string): Attachment | null {
  const m = path.match(ATTACHMENT_PATH);
  return m ? { path, name: decodeName(m[3]), size: 0, uploadedAt: "" } : null;
}
