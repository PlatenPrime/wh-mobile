import { describe, expect, it } from "vitest";

import { ApiError } from "./api-error";
import { unwrapEntityOrData } from "./unwrap-entity-or-data";

describe("unwrapEntityOrData", () => {
  it("uses exists envelope when present", () => {
    expect(
      unwrapEntityOrData<{ id: string }>({
        exists: true,
        data: { id: "1" },
      }),
    ).toEqual({ id: "1" });
  });

  it("returns null when exists is false", () => {
    expect(unwrapEntityOrData({ exists: false, data: null })).toBeNull();
  });

  it("unwraps required { data } when exists is absent", () => {
    expect(unwrapEntityOrData<{ id: string }>({ data: { id: "2" } })).toEqual({
      id: "2",
    });
  });

  it("throws when required data is missing", () => {
    expect(() => unwrapEntityOrData({ message: "ok" })).toThrow(ApiError);
  });
});
