import { describe, expect, it } from "vitest";
import {
  filterArtikulInput,
  formatArtikulInput,
  isCompleteArtikul,
} from "./artikul-input";

describe("filterArtikulInput", () => {
  it("keeps only digits and cuts to 8", () => {
    expect(filterArtikulInput("12ab34-567890")).toBe("12345678");
    expect(filterArtikulInput("123")).toBe("123");
  });
});

describe("formatArtikulInput", () => {
  it("formats 8 digits as ЦЦЦЦ-ЦЦЦЦ", () => {
    expect(formatArtikulInput("12345678")).toBe("1234-5678");
  });

  it("does not insert hyphen for fewer than 5 digits", () => {
    expect(formatArtikulInput("1234")).toBe("1234");
    expect(formatArtikulInput("12")).toBe("12");
  });

  it("inserts hyphen starting from the 5th digit", () => {
    expect(formatArtikulInput("12345")).toBe("1234-5");
  });
});

describe("isCompleteArtikul", () => {
  it("is true only for exactly 8 digits, with or without hyphen", () => {
    expect(isCompleteArtikul("12345678")).toBe(true);
    expect(isCompleteArtikul("1234-5678")).toBe(true);
    expect(isCompleteArtikul("1234")).toBe(false);
    expect(isCompleteArtikul("1234567")).toBe(false);
    expect(isCompleteArtikul("")).toBe(false);
  });
});
