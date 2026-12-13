/**
 * Soft-404 envelope `{ exists, message, data }`.
 * Returns `data` when `exists === true` and data is present; otherwise `null`.
 * Does not throw — callers map `null` to EmptyView.
 */
export function unwrapEntity<T>(response: unknown): T | null {
  if (typeof response !== "object" || response === null) {
    return null;
  }

  const envelope = response as {
    exists?: unknown;
    data?: unknown;
  };

  if (envelope.exists !== true) {
    return null;
  }

  if (envelope.data === undefined || envelope.data === null) {
    return null;
  }

  return envelope.data as T;
}
