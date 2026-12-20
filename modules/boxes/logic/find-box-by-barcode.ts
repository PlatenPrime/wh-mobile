import type { BoxDto } from "@/modules/boxes/api/types/dto";
import { normalizeBar } from "@/modules/arts/logic/normalize-bar";

/**
 * Exact barcode lookup against the cached boxes collection.
 * Comparison uses the same normalization as catalog label scans.
 */
export function findBoxByBarcode(
  boxes: BoxDto[],
  rawBarcode: string,
): BoxDto | undefined {
  const barcode = normalizeBar(rawBarcode);
  if (barcode.length === 0) {
    return undefined;
  }

  return boxes.find((box) =>
    box.barcodes.some((value) => normalizeBar(value) === barcode),
  );
}
