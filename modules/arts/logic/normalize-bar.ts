/**
 * Normalize a scanned (or pasted) Art.bar / label value before search insert.
 * Does not apply artikul masks — catalog `search` stays free-form.
 */
export function normalizeBar(raw: string): string {
  return raw.trim().replace(/\s+/g, "");
}
