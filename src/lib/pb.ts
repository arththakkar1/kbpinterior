export const PB_API_URL = (
  process.env.NEXT_PUBLIC_API_URL ||
  process.env.NEXT_PUBLIC_PB_API_URL ||
  "https://insightful-yellow-sandpiper-52.hostingersite.com/api"
).replace(/\/+$/, "");

export const ADMIN_COOKIE_NAME = "pb_admin_token";

export interface SiteContentRecord {
  id: string;
  key: string;
  data: unknown;
  created: string;
  updated: string;
}

export async function authSuperuser(identity: string, password: string) {
  const res = await fetch(
    `${PB_API_URL}/collections/_superusers/auth-with-password`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ identity, password }),
      cache: "no-store",
    }
  );
  if (!res.ok) {
    const err = await res.text();
    throw new Error(err || "Invalid credentials");
  }
  return (await res.json()) as { token: string; record: { email: string } };
}

export async function verifySuperuserToken(token: string): Promise<boolean> {
  if (!token) return false;
  try {
    const res = await fetch(
      `${PB_API_URL}/collections/_superusers/auth-refresh`,
      {
        method: "POST",
        headers: { Authorization: token },
        cache: "no-store",
      }
    );
    return res.ok;
  } catch {
    return false;
  }
}

export async function fetchAllSiteContent(): Promise<Record<string, unknown>> {
  try {
    const res = await fetch(
      `${PB_API_URL}/collections/site_content/records?perPage=200`,
      { cache: "no-store" }
    );
    if (!res.ok) return {};
    const json = (await res.json()) as { items?: SiteContentRecord[] };
    const map: Record<string, unknown> = {};
    for (const item of json.items || []) {
      map[item.key] = item.data;
    }
    return map;
  } catch {
    return {};
  }
}

export async function fetchSiteSection<T>(
  key: string,
  fallback: T
): Promise<T> {
  try {
    const filter = encodeURIComponent(`key="${key}"`);
    const res = await fetch(
      `${PB_API_URL}/collections/site_content/records?filter=${filter}&perPage=1`,
      { cache: "no-store" }
    );
    if (!res.ok) return fallback;
    const json = (await res.json()) as { items?: SiteContentRecord[] };
    if (json.items && json.items.length > 0 && json.items[0].data != null) {
      return json.items[0].data as T;
    }
    return fallback;
  } catch {
    return fallback;
  }
}

export async function upsertSiteSection(
  key: string,
  data: unknown,
  token: string
): Promise<SiteContentRecord> {
  const filter = encodeURIComponent(`key="${key}"`);
  const existingRes = await fetch(
    `${PB_API_URL}/collections/site_content/records?filter=${filter}&perPage=1`,
    {
      headers: { Authorization: token },
      cache: "no-store",
    }
  );

  if (existingRes.ok) {
    const existingJson = (await existingRes.json()) as {
      items?: SiteContentRecord[];
    };
    if (existingJson.items && existingJson.items.length > 0) {
      const id = existingJson.items[0].id;
      const updateRes = await fetch(
        `${PB_API_URL}/collections/site_content/records/${id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: token,
          },
          body: JSON.stringify({ key, data }),
          cache: "no-store",
        }
      );
      if (!updateRes.ok) {
        throw new Error(await updateRes.text());
      }
      return (await updateRes.json()) as SiteContentRecord;
    }
  }

  const createRes = await fetch(
    `${PB_API_URL}/collections/site_content/records`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: token,
      },
      body: JSON.stringify({ key, data }),
      cache: "no-store",
    }
  );
  if (!createRes.ok) {
    throw new Error(await createRes.text());
  }
  return (await createRes.json()) as SiteContentRecord;
}
