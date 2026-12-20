/**
 * Builds the next quants array for PATCH.
 * Only finite positive numbers are accepted; duplicates are skipped.
 * Result is sorted ascending for stable chips in the scan UI.
 */
export function appendUniqueQuant(
  quants: number[],
  nextQuant: number,
): number[] {
  if (!Number.isFinite(nextQuant) || nextQuant <= 0) {
    return quants;
  }

  if (quants.includes(nextQuant)) {
    return [...quants].sort((left, right) => left - right);
  }

  return [...quants, nextQuant].sort((left, right) => left - right);
}
