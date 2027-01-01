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
  T extends { slug: string; title?: string; previousSlugs?: string[] },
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

  const oldIndex = projects.findIndex(item => item.previousSlugs?.includes(normalizedTarget));
  if (oldIndex !== -1) return oldIndex;

  return projects.findIndex(
    (item) =>
      typeof item.title === "string" &&
      slugifyProjectTitle(item.title) === normalizedTarget
  );
}

export function projectUrlError(projects: { slug: string; previousSlugs?: string[] }[]) {
  const used = new Set<string>();
  for (const project of projects) {
    if (!project || (project.previousSlugs !== undefined && !Array.isArray(project.previousSlugs))) {
      return "Invalid project URL history.";
    }
    for (const slug of [project.slug, ...(project.previousSlugs ?? [])]) {
      if (typeof slug !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
        return "Use lowercase letters, numbers and single hyphens for project URLs.";
      }
      if (used.has(slug)) return "This URL is already used by a project or a previous link.";
      used.add(slug);
    }
  }
  return "";
}
