import { createHash } from "node:crypto";
import { PB_API_URL } from "./pb";
import type { CmsSectionKey } from "./cms-defaults";

// PocketBase can reorder JSON properties when a record is read back.
export function revision(value: unknown) {
  const json = JSON.stringify(value, (_, v) =>
    v && typeof v === "object" && !Array.isArray(v)
      ? Object.fromEntries(Object.keys(v).sort().map(k => [k, v[k]]))
      : v
  );
  return createHash("sha256").update(json).digest("hex");
}

const name = "kbp_cms_save_locks";
const base = `${PB_API_URL}/collections`;
const endpoint = `${base}/${name}/records`;

export class SaveBusy extends Error {}

// A unique database index serializes the revision check and write across
// server instances. A crashed request leaves a short-lived lease.
export async function withSectionLock<T>(key: CmsSectionKey, token: string, write: () => Promise<T>) {
  const headers = { Authorization: token, "Content-Type": "application/json" };
  const options = { headers, cache: "no-store" as const };
  let schema = await fetch(`${base}/${name}`, options);
  if (schema.status === 404) {
    schema = await fetch(base, {
      ...options, method: "POST", body: JSON.stringify({
        name, type: "base", listRule: null, viewRule: null, createRule: null,
        updateRule: null, deleteRule: null,
        fields: [{ name: "section", type: "text", required: true }, { name: "expires", type: "number", required: true }],
        indexes: [`CREATE UNIQUE INDEX idx_kbp_save_section ON ${name} (section)`],
      }),
    });
    if (!schema.ok) schema = await fetch(`${base}/${name}`, options);
  }
  if (!schema.ok) throw new Error("Save locks unavailable");
  const config = await schema.json();
  if (config.name !== name || !config.indexes?.some((index: string) => /unique index.*idx_kbp_save_section/i.test(index)) ||
      ["listRule","viewRule","createRule","updateRule","deleteRule"].some(k => config[k] !== null)) {
    throw new Error("Unsafe save lock configuration");
  }
  const lock = await fetch(endpoint, {
    ...options, method: "POST", body: JSON.stringify({ section: key, expires: Date.now() + 120000 }),
  });
  if (!lock.ok) {
    const filter = encodeURIComponent(`section="${key}"`);
    const response = await fetch(`${endpoint}?filter=${filter}&perPage=1`, options);
    const prior = response.ok && (await response.json()).items?.[0];
    if (!prior) throw new Error("Could not reserve section");
    if (prior.expires < Date.now()) {
      await fetch(`${endpoint}/${prior.id}`, { ...options, method: "DELETE" });
    }
    throw new SaveBusy();
  }
  const { id } = await lock.json();
  try {
    return await write();
  } finally {
    // A failed cleanup must not make a committed write look unsuccessful.
    await fetch(`${endpoint}/${id}`, { ...options, method: "DELETE" }).catch(() => {});
  }
}
