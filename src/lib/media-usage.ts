// Match the PocketBase record, irrespective of host, thumbnail parameters or file name.
export function mediaUsage(sections: object) {
  const usage = new Map<string, Set<string>>();
  function visit(value: unknown, section: string) {
    if (typeof value === "string") {
      for (const match of value.matchAll(/\/files\/[^/\s]+\/([a-zA-Z0-9_-]+)\//g)) {
        const locations = usage.get(match[1]) ?? new Set<string>();
        locations.add(section);
        usage.set(match[1], locations);
      }
    } else if (value && typeof value === "object") {
      for (const child of Object.values(value)) visit(child, section);
    }
  }
  for (const [section, content] of Object.entries(sections)) visit(content, section);
  return usage;
}
