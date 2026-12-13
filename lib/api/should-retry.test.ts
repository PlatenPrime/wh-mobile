import { describe, expect, it } from "vitest";

import { ApiError } from "./api-error";
import { shouldRetryQuery } from "./should-retry";

describe("shouldRetryQuery", () => {
  it("retries network status 0", () => {
    expect(shouldRetryQuery(0, new ApiError(0, "offline"))).toBe(true);
  });

  it("retries 5xx", () => {
    expect(shouldRetryQuery(0, new ApiError(503, "upstream"))).toBe(true);
  });

  it("retries 408 timeout", () => {
    expect(shouldRetryQuery(1, new ApiError(408, "timed out"))).toBe(true);
  });

  it("does not retry 4xx except 408", () => {
    expect(shouldRetryQuery(0, new ApiError(400, "bad"))).toBe(false);
    expect(shouldRetryQuery(0, new ApiError(401, "unauth"))).toBe(false);
    expect(shouldRetryQuery(0, new ApiError(403, "forbidden"))).toBe(false);
    expect(shouldRetryQuery(0, new ApiError(404, "missing"))).toBe(false);
  });

  it("stops after 3 failures", () => {
    expect(shouldRetryQuery(3, new ApiError(503, "upstream"))).toBe(false);
    expect(shouldRetryQuery(3, new ApiError(0, "offline"))).toBe(false);
  });

  it("retries raw network TypeError by message", () => {
    expect(shouldRetryQuery(0, new TypeError("Network request failed"))).toBe(
      true,
    );
  });

  it("does not retry programming TypeError", () => {
    expect(
      shouldRetryQuery(0, new TypeError("Cannot read properties of undefined")),
    ).toBe(false);
  });

  it("does not retry unknown non-network errors", () => {
    expect(shouldRetryQuery(0, new Error("boom"))).toBe(false);
  });
});
