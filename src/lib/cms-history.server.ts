import { revision } from "./cms-revisions.server";
import { isDeepStrictEqual } from "node:util";
import { CMS_DEFAULTS, mergeCmsWithDefaults, type CmsSectionKey } from "./cms-defaults";
import type { PreviousVersion, RollbackHistory } from "./cms-rollback";
import { PB_API_URL, readLibraryRecords, upsertSiteSection, type SiteContentRecord } from "./pb";

// One private row per site_content record, keyed by its PocketBase ID.
// The public site_content collection must never carry unpublished history.
const name = "kbp_cms_rollback";
const endpoint = `${PB_API_URL}/collections/${name}`;
type Snapshot = PreviousVersion & { target: unknown };
type Backup = { id: string; snapshots: Snapshot[] };

async function historyExists(token: string, create: boolean) {
  const headers = { Authorization: token, "Content-Type": "application/json" };
  let res = await fetch(endpoint, { headers, cache: "no-store" });
  if (res.status === 404 && create) {
    res = await fetch(`${PB_API_URL}/collections`, {
      method: "POST", headers, cache: "no-store",
      body: JSON.stringify({
        name, type: "base", listRule: null, viewRule: null, createRule: null,
        updateRule: null, deleteRule: null,
        fields: [{ name: "snapshots", type: "json", required: true, maxSize: 16000000 }],
      }),
    });
  } else if (res.status === 404) return false;
  if (!res.ok) throw new Error("Unable to access rollback storage");
  const schema = await res.json();
  if (schema.name !== name || ["listRule", "viewRule", "createRule", "updateRule", "deleteRule"]
    .some(rule => schema[rule] !== null)) throw new Error("Rollback storage must be private");
  return true;
}

export async function loadAdminContent(token: string, savingKey?: CmsSectionKey) {
  const filter = savingKey ? `key="${savingKey}"` : "";
  const records = await readLibraryRecords<SiteContentRecord>("site_content", token, filter);
  if ((!savingKey && records.length === 0) || records.some(r => !r.id || !r.key || r.data == null)) {
    throw new Error("Missing site content");
  }
  const remote = Object.fromEntries(records.map(record => [record.key, record.data]));
  const sections = mergeCmsWithDefaults(remote);
  const history: RollbackHistory = {};
  const backups = await historyExists(token, !!savingKey && !!records.length)
    ? await readLibraryRecords<Backup>(name, token, savingKey && records.length ? `id="${records[0].id}"` : "")
    : [];
  for (const row of records) {
    if (!Object.hasOwn(CMS_DEFAULTS, row.key)) continue;
    const key = row.key as CmsSectionKey;
    const backup = backups.find(item => item.id === row.id);
    const match = backup?.snapshots.find(item => isDeepStrictEqual(item.target, row.data));
    if (match) history[key] = { batch: match.batch, replacedAt: match.replacedAt, data: match.data };
  }
  return { sections, history, records, backups, remote };
}

export async function saveWithRollback(key: CmsSectionKey, data: unknown, token: string, batch: string, expected: string) {
  const { sections, records, backups, history } = await loadAdminContent(token, key);
  const row = records[0];
  const current = revision(sections[key]);
  if (expected !== current) {
    return { conflict: true as const, current: sections[key], revision: current, previous: history[key] ?? null };
  }
  if (row && isDeepStrictEqual(data, sections[key])) {
    return { revision: current, previous: history[key] ?? null };
  }
  const previous = row ? { data: sections[key], batch, replacedAt: new Date().toISOString() } : null;
  if (row && previous) {
    // Write ahead. If the content write fails, the old matching snapshot still
    // works. A retry replaces the uncommitted candidate instead of nesting it.
    const existing = backups.find(item => item.id === row.id);
    const snapshots: Snapshot[] = [{ ...previous, target: data }];
    const prior = history[key];
    if (prior) snapshots.push({ ...prior, target: row.data });
    const result = await fetch(`${endpoint}/records${existing ? "/" + row.id : ""}`, {
      method: existing ? "PATCH" : "POST",
      headers: { Authorization: token, "Content-Type": "application/json" },
      body: JSON.stringify({ id: row.id, snapshots }), cache: "no-store",
    });
    if (!result.ok) throw new Error("Could not preserve previous content");
  }
  const record = await upsertSiteSection(key, data, token, row?.id);
  return { revision: revision(mergeCmsWithDefaults({ [key]: record.data })[key]), previous };
}

export async function readMediaReferences(token: string) {
  const { remote, history } = await loadAdminContent(token);
  for (const [key, entry] of Object.entries(history)) remote["rollback_" + key] = entry.data;
  return remote;
}
