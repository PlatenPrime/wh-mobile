import type { BoxDto } from "@/modules/boxes/api/types/dto";
import { describe, expect, it } from "vitest";
import { findBoxByBarcode } from "./find-box-by-barcode";

const boxes: BoxDto[] = [
  {
    _id: "box-1",
    artikul: "1234-5678",
    barcodes: ["4600123456789", "BOX-AAA"],
    quants: [12],
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
  {
    _id: "box-2",
    artikul: "8765-4321",
    barcodes: ["  999  "],
    quants: [6, 12],
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
];

describe("findBoxByBarcode", () => {
  it("finds a box by exact barcode", () => {
    expect(findBoxByBarcode(boxes, "4600123456789")?._id).toBe("box-1");
  });

  it("normalizes whitespace before lookup", () => {
    expect(findBoxByBarcode(boxes, "  999  ")?._id).toBe("box-2");
  });

  it("returns undefined when no box owns the barcode", () => {
    expect(findBoxByBarcode(boxes, "missing")).toBeUndefined();
  });

  it("returns undefined for an empty barcode", () => {
    expect(findBoxByBarcode(boxes, "   ")).toBeUndefined();
  });
});
