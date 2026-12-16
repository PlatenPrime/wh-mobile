import { normalizeBar } from "@/modules/arts/logic/normalize-bar";

/**
 * Write a scan/paste payload into the same catalog `search` setter as manual input.
 * Empty/whitespace-only payloads are ignored (search unchanged).
 */
export function applyScanToSearch(
  raw: string,
  onSearchChange: (text: string) => void,
): boolean {
  const normalized = normalizeBar(raw);
  if (normalized.length === 0) {
    return false;
  }

  onSearchChange(normalized);
  return true;
}
