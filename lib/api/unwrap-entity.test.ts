import { describe, expect, it } from "vitest";

import { unwrapEntity } from "./unwrap-entity";

describe("unwrapEntity", () => {
  it("returns data when exists is true", () => {
    expect(
      unwrapEntity<{ id: string }>({
        exists: true,
        message: "ok",
        data: { id: "1" },
      }),
    ).toEqual({ id: "1" });
  });

  it("returns null when exists is false", () => {
    expect(
      unwrapEntity({ exists: false, message: "not found", data: null }),
    ).toBeNull();
  });

  it("returns null when data is null despite exists true", () => {
    expect(
      unwrapEntity({ exists: true, message: "ok", data: null }),
    ).toBeNull();
  });

  it("returns null for non-objects", () => {
    expect(unwrapEntity(null)).toBeNull();
    expect(unwrapEntity("x")).toBeNull();
  });
});
