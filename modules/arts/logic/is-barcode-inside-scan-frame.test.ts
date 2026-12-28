import { describe, expect, it } from "vitest";
import { isBarcodeInsideScanFrame } from "./is-barcode-inside-scan-frame";

const preview = { width: 400, height: 300 };
const frame = { x: 40, y: 110, width: 320, height: 64 };

describe("isBarcodeInsideScanFrame", () => {
  it("accepts a barcode fully inside the frame", () => {
    expect(
      isBarcodeInsideScanFrame(
        {
          bounds: {
            origin: { x: 80, y: 120 },
            size: { width: 200, height: 40 },
          },
        },
        frame,
        preview,
      ),
    ).toBe(true);
  });

  it("rejects a barcode that sticks out of the frame", () => {
    expect(
      isBarcodeInsideScanFrame(
        {
          bounds: {
            origin: { x: 80, y: 100 },
            size: { width: 200, height: 40 },
          },
        },
        frame,
        preview,
      ),
    ).toBe(false);
  });

  it("prefers corner points over detector bounds", () => {
    expect(
      isBarcodeInsideScanFrame(
        {
          bounds: {
            origin: { x: 80, y: 120 },
            size: { width: 200, height: 40 },
          },
          cornerPoints: [
            { x: 90, y: 40 },
            { x: 250, y: 40 },
            { x: 250, y: 80 },
            { x: 90, y: 80 },
          ],
        },
        frame,
        preview,
      ),
    ).toBe(false);
  });

  it("falls back to corner points when bounds are empty", () => {
    expect(
      isBarcodeInsideScanFrame(
        {
          bounds: {
            origin: { x: 0, y: 0 },
            size: { width: 0, height: 0 },
          },
          cornerPoints: [
            { x: 90, y: 118 },
            { x: 250, y: 118 },
            { x: 250, y: 158 },
            { x: 90, y: 158 },
          ],
        },
        frame,
        preview,
      ),
    ).toBe(true);
  });

  it("rejects a scan without usable geometry", () => {
    expect(
      isBarcodeInsideScanFrame(
        {
          bounds: {
            origin: { x: 0, y: 0 },
            size: { width: 0, height: 0 },
          },
          cornerPoints: [],
        },
        frame,
        preview,
      ),
    ).toBe(false);
  });

  it("scales normalized coordinates to the preview size", () => {
    expect(
      isBarcodeInsideScanFrame(
        {
          bounds: {
            origin: { x: 0.2, y: 0.4 },
            size: { width: 0.5, height: 0.12 },
          },
        },
        frame,
        preview,
      ),
    ).toBe(true);
  });

  it("rejects a barcode that maps outside the visible preview", () => {
    expect(
      isBarcodeInsideScanFrame(
        {
          cornerPoints: [
            { x: 90, y: -40 },
            { x: 250, y: -40 },
            { x: 250, y: 10 },
            { x: 90, y: 10 },
          ],
        },
        frame,
        preview,
      ),
    ).toBe(false);
  });

  it("converts pixel coordinates that overflow the preview dp size", () => {
    expect(
      isBarcodeInsideScanFrame(
        {
          cornerPoints: [
            { x: 270, y: 360 },
            { x: 750, y: 360 },
            { x: 750, y: 474 },
            { x: 270, y: 474 },
          ],
        },
        frame,
        preview,
        3,
      ),
    ).toBe(true);
  });

  it("converts pixel coordinates that only slightly exceed the preview size", () => {
    expect(
      isBarcodeInsideScanFrame(
        {
          cornerPoints: [
            { x: 180, y: 250 },
            { x: 500, y: 250 },
            { x: 500, y: 330 },
            { x: 180, y: 330 },
          ],
        },
        frame,
        preview,
        2,
      ),
    ).toBe(true);
  });

  it("accepts a tall barcode that fits in a large scan frame", () => {
    expect(
      isBarcodeInsideScanFrame(
        {
          cornerPoints: [
            { x: 80, y: 70 },
            { x: 300, y: 70 },
            { x: 300, y: 190 },
            { x: 80, y: 190 },
          ],
        },
        { x: 32, y: 56, width: 336, height: 180 },
        preview,
      ),
    ).toBe(true);
  });

  it("rejects a scan before the frame is measured", () => {
    expect(
      isBarcodeInsideScanFrame(
        {
          bounds: {
            origin: { x: 80, y: 120 },
            size: { width: 200, height: 40 },
          },
        },
        null,
        preview,
      ),
    ).toBe(false);
  });
});
