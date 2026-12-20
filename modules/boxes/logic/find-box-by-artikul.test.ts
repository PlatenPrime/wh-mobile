import type { BoxDto } from "@/modules/boxes/api/types/dto";
import { describe, expect, it } from "vitest";
import { findBoxByArtikul } from "./find-box-by-artikul";

const boxes: BoxDto[] = [
  {
    _id: "box-b",
    artikul: "1234-5678",
    barcodes: ["B"],
    quants: [24],
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
  {
    _id: "box-a",
    artikul: "1234-5678",
    barcodes: ["A"],
    quants: [12],
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
  {
    _id: "box-c",
    artikul: "8765-4321",
    barcodes: ["C"],
    quants: [6],
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
];

describe("findBoxByArtikul", () => {
  it("returns the only box for an artikul", () => {
    expect(findBoxByArtikul(boxes, "8765-4321")?._id).toBe("box-c");
  });

  it("picks the lowest id when several boxes share an artikul", () => {
    expect(findBoxByArtikul(boxes, "1234-5678")?._id).toBe("box-a");
  });

  it("returns undefined when the artikul has no box", () => {
    expect(findBoxByArtikul(boxes, "0000-0000")).toBeUndefined();
  });
});
