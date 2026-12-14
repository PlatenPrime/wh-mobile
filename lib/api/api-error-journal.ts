/**
 * Safe API error journal: only method, path, status, message.
 * Never accepts headers, request body, or tokens — keep secrets out of device logs.
 */

export interface ApiErrorJournalEntry {
  method: string;
  path: string;
  status: number;
  message: string;
}

/**
 * Log a normalized API failure for on-device debugging.
 * Writes a fixed allowlist of fields only.
 */
export function logApiError(entry: ApiErrorJournalEntry): void {
  const { method, path, status, message } = entry;
  console.error("[api]", { method, path, status, message });
}
