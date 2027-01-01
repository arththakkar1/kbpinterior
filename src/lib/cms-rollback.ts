import type { CmsData, CmsSectionKey } from "./cms-defaults";

export type PreviousVersion = {
  batch: string;
  replacedAt: string;
  data: CmsData[CmsSectionKey];
};

export type RollbackHistory = Partial<Record<CmsSectionKey, PreviousVersion>>;

export function rollbackPlan(keys: CmsSectionKey[], dirty: Set<CmsSectionKey>, history: RollbackHistory) {
  const pending = keys.filter(key => dirty.has(key));
  if (pending.length) {
    if (pending.includes("projects") && dirty.has("home_selected_projects")) {
      pending.push("home_selected_projects");
    }
    return { keys: pending, discard: true, replacedAt: "" };
  }

  // A page can edit several CMS records. Never mix unrelated save operations.
  const latest = keys.map(key => history[key]).filter((item): item is PreviousVersion => !!item)
    .sort((a, b) => b.replacedAt.localeCompare(a.replacedAt))[0];
  if (!latest) return null;
  const targets = keys.filter(key => history[key]?.batch === latest.batch);
  if (targets.includes("projects") && history.home_selected_projects?.batch === latest.batch) {
    if (dirty.has("home_selected_projects")) return null;
    targets.push("home_selected_projects");
  }
  return { keys: targets, discard: false, replacedAt: latest.replacedAt };
}
