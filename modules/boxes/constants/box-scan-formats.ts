import type { BarcodeSettings, BarcodeType } from "expo-camera";

/**
 * Box-label formats for the pallet scan flow.
 * Includes QR: warehouse box codes are often QR, unlike Art.bar labels.
 */
export const BOX_BARCODE_SCAN_FORMATS: BarcodeType[] = [
  "ean13",
  "ean8",
  "code128",
  "qr",
  "code39",
  "upc_a",
  "upc_e",
];

export const BOX_BARCODE_SCANNER_SETTINGS: BarcodeSettings = {
  barcodeTypes: BOX_BARCODE_SCAN_FORMATS,
};
