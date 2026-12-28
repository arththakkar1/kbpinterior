export function slugifyProjectTitle(value: string): string {
  let decoded = value;
  try {
    decoded = decodeURIComponent(value);
  } catch {
    // Keep original string if URI decoding fails
  }
  return decoded
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function findProjectIndexBySlug<
  T extends { slug: string; title?: string },
>(projects: T[], rawSlug: string): number {
  let decoded = rawSlug;
  try {
    decoded = decodeURIComponent(rawSlug);
  } catch {
    // ignore malformed encoding
  }

  const exactIdx = projects.findIndex(
    (item) => item.slug === rawSlug || item.slug === decoded
  );
  if (exactIdx !== -1) return exactIdx;

  const normalizedTarget = slugifyProjectTitle(rawSlug);
  if (!normalizedTarget) return -1;

  const normSlugIdx = projects.findIndex(
    (item) => slugifyProjectTitle(item.slug) === normalizedTarget
  );
  if (normSlugIdx !== -1) return normSlugIdx;

  return projects.findIndex(
    (item) =>
      typeof item.title === "string" &&
      slugifyProjectTitle(item.title) === normalizedTarget
  );
}
