"use client";

import type { CmsData, CmsSectionKey } from "@/lib/cms-defaults";

type Value = CmsData[CmsSectionKey];
export type Conflict = { key: CmsSectionKey; saved: Value; base: Value };

// Only reapply fields edited in this tab. Arrays are ordered and must be
// reviewed as one value because another editor may have reordered them.
function changes(base: unknown, draft: unknown, saved: unknown) {
  const object = (value: unknown): Record<string, unknown> =>
    value && typeof value === "object" && !Array.isArray(value)
      ? value as Record<string, unknown> : { content: value };
  const a = object(base), b = object(draft), c = object(saved);
  return [...new Set([...Object.keys(a), ...Object.keys(b), ...Object.keys(c)])]
    .filter(key => JSON.stringify(b[key]) !== JSON.stringify(c[key]))
    .map(key => ({ key, draft: b[key], saved: c[key], edited: JSON.stringify(a[key]) !== JSON.stringify(b[key]) }));
}

export function DraftConflict({ conflict, draft, resolve }: {
  conflict: Conflict;
  draft: Value;
  resolve: (value: Value) => void;
}) {
  const differences = changes(conflict.base, draft, conflict.saved);
  const keep = () => {
    if (Array.isArray(draft)) return resolve(draft);
    const next = { ...conflict.saved };
    for (const row of differences) {
      if (row.edited) Object.assign(next, { [row.key]: row.draft });
    }
    resolve(next as Value);
  };
  const format = (value: unknown) => typeof value === "string" ? value : JSON.stringify(value, null, 2) ?? "Removed";
  return (
    <section role="alert" className="mb-5 rounded-xl border border-amber-500/60 bg-zinc-900 p-4 text-sm text-zinc-100">
      <h2 className="font-semibold">Review conflicting edits · {conflict.key.replaceAll("_", " ")}</h2>
      <p className="my-2">This section changed elsewhere. Review the differences before saving again.
        Keeping your edits replaces each marked field or list in full. Other fields use the latest saved values.</p>
      <div className="max-h-72 overflow-auto">
        {differences.map(row => (
          <div key={row.key} className="mb-3">
            <strong>{row.key} · {row.edited ? "Your edit" : "Updated elsewhere"}</strong>
            <div className="grid gap-2 sm:grid-cols-2">
              {[row.saved, row.draft].map((value, i) => (
                <div key={i} className="min-w-0 rounded bg-zinc-950 p-2">
                  <p className="text-xs text-zinc-300">{i ? "Your draft" : "Latest saved"}</p>
                  <pre className="whitespace-pre-wrap break-all text-xs">{format(value)}</pre>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" className="rounded border px-3 py-2" onClick={keep}>Keep my edits as a draft</button>
        <button type="button" className="rounded border px-3 py-2" onClick={() => {
          if (window.confirm("Discard this section’s draft and use the latest saved version?")) resolve(conflict.saved);
        }}>Use latest saved version</button>
      </div>
    </section>
  );
}
