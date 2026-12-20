import { normalizeBar } from "@/modules/arts/logic/normalize-bar";

/**
 * Builds the next barcodes array for PATCH.
 * Empty input is ignored; duplicates after normalizeBar are skipped.
 */
export function appendUniqueBarcode(
  barcodes: string[],
  rawBarcode: string,
): string[] {
  const barcode = normalizeBar(rawBarcode);
  if (barcode.length === 0) {
    return barcodes;
  }

  const alreadyPresent = barcodes.some(
    (value) => normalizeBar(value) === barcode,
  );
  if (alreadyPresent) {
    return barcodes;
  }

  return [...barcodes, barcode];
}
