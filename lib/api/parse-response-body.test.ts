import { describe, expect, it } from "vitest";

import { ApiError } from "./api-error";
import { parseResponseBody } from "./parse-response-body";

describe("parseResponseBody", () => {
  it("returns null for empty or whitespace body", () => {
    expect(parseResponseBody("", true, "fail")).toBeNull();
    expect(parseResponseBody("   \n", true, "fail")).toBeNull();
  });

  it("parses valid JSON", () => {
    expect(parseResponseBody('{"a":1}', true, "fail")).toEqual({ a: 1 });
  });

  it("throws on success with invalid JSON", () => {
    expect(() => parseResponseBody("not-json", true, "fail")).toThrow(ApiError);
  });

  it("returns null on error status with invalid JSON", () => {
    expect(parseResponseBody("not-json", false, "fail")).toBeNull();
  });
});
