/**
 * Resolve 3 display paragraphs for each Leadership profile without inventing facts.
 * Explicit `paragraphs` always win; otherwise fall back cleanly to splitting `bio`.
 */
export function resolveLeaderParagraphs(
  explicit?: string[],
  bio?: string
): string[] {
  const fromExplicit = (explicit || []).map((p) => p.trim()).filter(Boolean);
  if (fromExplicit.length > 0) return fromExplicit.slice(0, 3);

  const raw = (bio || "").trim();
  if (!raw) return [];

  const byBlankLine = raw
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);
  if (byBlankLine.length >= 2) return byBlankLine.slice(0, 3);

  // Split at sentence boundaries while skipping single-letter initials like "B." or "P."
  // and common abbreviations (e.g. "Mr.", "Dr.", "St.", "No.").
  const sentences = raw
    .split(/(?<=[.?!])(?<!\b[A-Z]\.)(?<!\b(?:Mr|Mrs|Ms|Dr|Sr|Jr|St|No|Co)\.)\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

  if (sentences.length >= 3) return sentences.slice(0, 3);

  if (sentences.length === 2) {
    // Split a compound second sentence cleanly at an em-dash when present
    const emParts = sentences[1]
      .split(/\s*[—–]\s*/)
      .map((p) => p.trim())
      .filter(Boolean);
    if (emParts.length >= 2) {
      const second = emParts[0].endsWith(".") ? emParts[0] : `${emParts[0]}.`;
      const rest = emParts.slice(1).join(" — ");
      const third = rest.charAt(0).toUpperCase() + rest.slice(1);
      return [sentences[0], second, third];
    }
    return sentences;
  }

  return [raw];
}

/** Always returns exactly 3 strings `[p1, p2, p3]` for Admin editing inputs. */
export function toEditableThreeParagraphs(
  explicit?: string[],
  bio?: string
): [string, string, string] {
  const resolved = resolveLeaderParagraphs(explicit, bio);
  return [resolved[0] || "", resolved[1] || "", resolved[2] || ""];
}
