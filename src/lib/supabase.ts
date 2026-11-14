const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SECRET_KEY;

export function storage(path: string, init: RequestInit = {}) {
  if (!url || !key) throw new Error("Supabase env vars missing");
  return fetch(`${url}/storage/v1/object/${path}`, {
    ...init,
    cache: "no-store",
    headers: { apikey: key, Authorization: `Bearer ${key}`, ...init.headers },
  });
}

// Browser uploads go straight to Supabase so large files never pass through our 4.5MB-limited functions.
export async function signedUploadUrl(objectPath: string) {
  const res = await storage(`upload/sign/${objectPath}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" });
  if (!res.ok) throw new Error(`sign upload ${res.status}: ${await res.text()}`);
  const { url: signed } = await res.json();
  return `${url}/storage/v1${signed}`;
}

export async function signedDownloadUrl(objectPath: string, expiresIn = 3600) {
  const res = await storage(`sign/${objectPath}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ expiresIn }) });
  if (!res.ok) return null;
  const { signedURL } = await res.json();
  return `${url}/storage/v1${signedURL}`;
}

export function db(path: string, init: RequestInit = {}) {
  if (!url || !key) throw new Error("Supabase env vars missing");
  return fetch(`${url}/rest/v1/${path}`, {
    ...init,
    cache: "no-store",
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      ...init.headers,
    },
  });
}
