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
