import type { ArtDto } from "@/modules/arts/api/types/dto";
import { describe, expect, it } from "vitest";
import { resolveArtPreview } from "./resolve-art-preview";

const art: ArtDto = {
  _id: "art-1",
  artikul: "1234-5678",
  nameukr: "Поточний артикул",
  namerus: "Текущий артикул",
  zone: "A1",
  __v: 0,
  btradeStock: {
    value: 0,
    date: "2026-01-01T00:00:00.000Z",
    _id: "stock-1",
  },
};

describe("resolveArtPreview", () => {
  it("returns the art when it matches the selected artikul", () => {
    expect(resolveArtPreview(art, "1234-5678", false)).toBe(art);
  });

  it("hides leftover data from a previous artikul", () => {
    expect(resolveArtPreview(art, "8765-4321", false)).toBeUndefined();
  });

  it("hides placeholder data even if the artikul matches", () => {
    expect(resolveArtPreview(art, "1234-5678", true)).toBeUndefined();
  });

  it("returns empty when no artikul is selected", () => {
    expect(resolveArtPreview(art, undefined, false)).toBeUndefined();
  });

  it("returns empty when the catalog card is missing", () => {
    expect(resolveArtPreview(null, "1234-5678", false)).toBeUndefined();
  });
});
