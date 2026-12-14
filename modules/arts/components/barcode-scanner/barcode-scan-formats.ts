import type { BarcodeSettings, BarcodeType } from "expo-camera";

/**
 * Product-label formats for the arts catalog scanner.
 * QR is omitted: warehouse QR codes are shelf or box links, not `Art.bar`.
 */
export const BARCODE_SCAN_FORMATS: BarcodeType[] = ["ean13", "ean8", "code128"];

export const BARCODE_SCANNER_SETTINGS: BarcodeSettings = {
  barcodeTypes: BARCODE_SCAN_FORMATS,
};
