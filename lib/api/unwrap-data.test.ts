import { describe, expect, it } from "vitest";

import { ApiError } from "./api-error";
import { unwrapData } from "./unwrap-data";

describe("unwrapData", () => {
  it("returns nested data", () => {
    expect(unwrapData<{ id: string }>({ data: { id: "1" } })).toEqual({
      id: "1",
    });
  });

  it("throws when response is null", () => {
    expect(() => unwrapData(null)).toThrow(ApiError);
  });

  it("throws when data is missing", () => {
    expect(() => unwrapData({ message: "ok" })).toThrow(ApiError);
  });

  it("throws when data is null", () => {
    expect(() => unwrapData({ data: null })).toThrow(ApiError);
  });
});
