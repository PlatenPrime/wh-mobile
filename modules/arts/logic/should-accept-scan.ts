/**
 * Whether a barcode payload should notify the caller.
 * The same value is ignored until the scanner session resets (screen close).
 */
export function shouldAcceptScan(
  lastAccepted: string | null,
  next: string,
): boolean {
  if (next.length === 0) {
    return false;
  }

  return next !== lastAccepted;
}
