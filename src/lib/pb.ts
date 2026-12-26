export const PB_API_URL = (
  process.env.NEXT_PUBLIC_API_URL ||
  process.env.NEXT_PUBLIC_PB_API_URL ||
  "https://insightful-yellow-sandpiper-52.hostingersite.com/api"
).replace(/\/+$/, "");

export const ADMIN_COOKIE_NAME = "pb_admin_token";

export type InquiryFormType =
  | "contact"
  | "design"
  | "turnkey"
  | "visit"
  | "kitchen";

export type InquiryStatus = "new" | "contacted" | "closed";

export interface InquiryRecord {
  id: string;
  formType: InquiryFormType;
  status: InquiryStatus;
  name: string;
  email?: string;
  phone?: string;
  city?: string;
  subject?: string;
  message?: string;
  sourcePage?: string;
  submittedAt: string;
  details?: Record<string, unknown>;
}

export interface CreateInquiryInput {
  formType: InquiryFormType;
  name: string;
  email?: string;
  phone?: string;
  city?: string;
  subject?: string;
  message?: string;
  sourcePage?: string;
  details?: Record<string, unknown>;
}

export interface SiteContentRecord {
  id: string;
  key: string;
  data: unknown;
  created?: string;
  updated?: string;
}

export interface MediaRecord {
  id: string;
  file: string;
  kind?: string;
  originalName?: string;
  created?: string;
  updated?: string;
}

interface MediaChunkRecord {
  id: string;
  uploadId: string;
  chunkIndex: number;
  chunk: string;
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

export async function fetchAllSiteContentForCache(): Promise<
  Record<string, unknown>
> {
  const res = await fetch(
    `${PB_API_URL}/collections/site_content/records?perPage=200`
  );
  if (!res.ok) {
    throw new Error(`PocketBase site_content fetch failed: ${res.status}`);
  }
  const json = (await res.json()) as { items?: SiteContentRecord[] };
  const map: Record<string, unknown> = {};
  for (const item of json.items || []) {
    map[item.key] = item.data;
  }
  return map;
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

export async function uploadMediaToPB(
  blob: Blob,
  filename: string,
  mimeType: string,
  kind: "image" | "audio",
  token: string
) {
  const fd = new FormData();
  fd.append("file", blob, filename);
  fd.append("kind", kind);
  fd.append("originalName", filename);

  const res = await fetch(`${PB_API_URL}/collections/media/records`, {
    method: "POST",
    headers: { Authorization: token },
    body: fd,
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(await res.text());
  }

  const rec = (await res.json()) as MediaRecord;
  return {
    id: rec.id,
    filename: rec.file,
    originalName: rec.originalName || filename,
    url: `${PB_API_URL}/files/media/${rec.id}/${rec.file}`,
    size: blob.size,
    type: mimeType,
  };
}

export async function listMediaFromPB(
  kind: "image" | "audio",
  token: string
) {
  const filter = encodeURIComponent(`kind="${kind}"`);
  const res = await fetch(
    `${PB_API_URL}/collections/media/records?filter=${filter}&perPage=200`,
    {
      headers: { Authorization: token },
      cache: "no-store",
    }
  );
  if (!res.ok) {
    throw new Error(await res.text());
  }
  const json = (await res.json()) as { items?: MediaRecord[] };
  return (json.items || [])
    .slice()
    .reverse()
    .map((rec) => ({
      id: rec.id,
      filename: rec.originalName || rec.file,
      url: `${PB_API_URL}/files/media/${rec.id}/${rec.file}`,
      size: 0,
      modifiedAt: rec.updated || rec.created || "",
    }));
}

export async function deleteMediaFromPB(id: string, token: string) {
  const res = await fetch(`${PB_API_URL}/collections/media/records/${id}`, {
    method: "DELETE",
    headers: { Authorization: token },
    cache: "no-store",
  });
  return res.ok;
}

export async function saveChunkToPB(
  uploadId: string,
  chunkIndex: number,
  chunkBlob: Blob,
  token: string
) {
  const fd = new FormData();
  fd.append("uploadId", uploadId);
  fd.append("chunkIndex", String(chunkIndex));
  fd.append("chunk", chunkBlob, `chunk-${chunkIndex}.bin`);

  const res = await fetch(`${PB_API_URL}/collections/media_chunks/records`, {
    method: "POST",
    headers: { Authorization: token },
    body: fd,
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(await res.text());
  }
  return (await res.json()) as MediaChunkRecord;
}

export async function assembleChunksFromPB(
  uploadId: string,
  totalChunks: number,
  filename: string,
  mimeType: string,
  kind: "image" | "audio",
  token: string
) {
  const filter = encodeURIComponent(`uploadId="${uploadId}"`);
  const listRes = await fetch(
    `${PB_API_URL}/collections/media_chunks/records?filter=${filter}&sort=chunkIndex&perPage=500`,
    {
      headers: { Authorization: token },
      cache: "no-store",
    }
  );
  if (!listRes.ok) {
    throw new Error(await listRes.text());
  }
  const listJson = (await listRes.json()) as { items?: MediaChunkRecord[] };
  const chunks = (listJson.items || []).sort(
    (a, b) => a.chunkIndex - b.chunkIndex
  );

  try {
    if (chunks.length < totalChunks) {
      throw new Error(
        `Missing uploaded chunks (${chunks.length}/${totalChunks}). Please try again.`
      );
    }

    const parts: ArrayBuffer[] = [];
    for (const c of chunks) {
      const fRes = await fetch(
        `${PB_API_URL}/files/media_chunks/${c.id}/${c.chunk}`,
        {
          headers: { Authorization: token },
          cache: "no-store",
        }
      );
      if (!fRes.ok) {
        throw new Error(`Failed to read chunk ${c.chunkIndex}`);
      }
      parts.push(await fRes.arrayBuffer());
    }

    const combined = new Blob(parts, { type: mimeType });
    return await uploadMediaToPB(combined, filename, mimeType, kind, token);
  } finally {
    await Promise.allSettled(
      chunks.map((c) =>
        fetch(`${PB_API_URL}/collections/media_chunks/records/${c.id}`, {
          method: "DELETE",
          headers: { Authorization: token },
          cache: "no-store",
        })
      )
    );
  }
}

export async function createInquiryInPB(input: CreateInquiryInput) {
  const payload = {
    formType: input.formType,
    status: "new" as InquiryStatus,
    name: input.name,
    email: input.email || "",
    phone: input.phone || "",
    city: input.city || "",
    subject: input.subject || "",
    message: input.message || "",
    sourcePage: input.sourcePage || "",
    submittedAt: new Date().toISOString(),
    details: input.details || {},
  };

  const res = await fetch(`${PB_API_URL}/collections/inquiries/records`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(await res.text());
  }
  return (await res.json()) as InquiryRecord;
}

export async function listInquiriesFromPB(
  token: string,
  filters?: { formType?: string; status?: string }
) {
  const clauses: string[] = [];
  if (
    filters?.formType &&
    ["contact", "design", "turnkey", "visit", "kitchen"].includes(
      filters.formType
    )
  ) {
    clauses.push(`formType="${filters.formType}"`);
  }
  if (
    filters?.status &&
    ["new", "contacted", "closed"].includes(filters.status)
  ) {
    clauses.push(`status="${filters.status}"`);
  }

  const all: InquiryRecord[] = [];
  let page = 1;
  while (true) {
    const params = new URLSearchParams({
      perPage: "500",
      page: String(page),
      sort: "-submittedAt",
    });
    if (clauses.length > 0) {
      params.set("filter", clauses.join(" && "));
    }

    const res = await fetch(
      `${PB_API_URL}/collections/inquiries/records?${params.toString()}`,
      {
        headers: { Authorization: token },
        cache: "no-store",
      }
    );

    if (!res.ok) {
      throw new Error(await res.text());
    }
    const json = (await res.json()) as {
      items?: InquiryRecord[];
      totalPages?: number;
    };
    const items = json.items || [];
    all.push(...items);
    if (!json.totalPages || page >= json.totalPages || items.length === 0) {
      break;
    }
    page += 1;
  }
  return all;
}

export async function updateInquiryStatusInPB(
  id: string,
  status: InquiryStatus,
  token: string
) {
  const res = await fetch(
    `${PB_API_URL}/collections/inquiries/records/${encodeURIComponent(id)}`,
    {
      method: "PATCH",
      headers: {
        Authorization: token,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status }),
      cache: "no-store",
    }
  );

  if (!res.ok) {
    if (res.status === 404) return null;
    throw new Error(await res.text());
  }
  return (await res.json()) as InquiryRecord;
}

export async function deleteInquiryFromPB(id: string, token: string) {
  const res = await fetch(
    `${PB_API_URL}/collections/inquiries/records/${encodeURIComponent(id)}`,
    {
      method: "DELETE",
      headers: { Authorization: token },
      cache: "no-store",
    }
  );
  return res.ok;
}
