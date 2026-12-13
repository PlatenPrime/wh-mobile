import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ApiError } from "./api-error";
import { DEFAULT_API_TIMEOUT_MS, apiRequest } from "./http-client";

vi.mock("@/modules/auth/utils/storage", () => ({
  getItem: vi.fn(async () => null),
}));

function hangingFetch(): typeof fetch {
  return vi.fn((_url: string | URL | Request, init?: RequestInit) => {
    return new Promise<Response>((_resolve, reject) => {
      const signal = init?.signal;
      if (!signal) {
        return;
      }
      if (signal.aborted) {
        reject(new DOMException("Aborted", "AbortError"));
        return;
      }
      signal.addEventListener(
        "abort",
        () => {
          reject(new DOMException("Aborted", "AbortError"));
        },
        { once: true },
      );
    });
  }) as unknown as typeof fetch;
}

describe("apiRequest timeout", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal("fetch", hangingFetch());
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.clearAllMocks();
  });

  it("aborts with default timeout and UA message", async () => {
    const expectation = expect(
      apiRequest("arts?page=1", { auth: "none" }),
    ).rejects.toEqual(
      new ApiError(408, "Сервер не відповів. Спробуйте ще раз."),
    );

    await vi.advanceTimersByTimeAsync(DEFAULT_API_TIMEOUT_MS);
    await expectation;
  });

  it("respects timeoutMs and timeoutMessage overrides", async () => {
    const expectation = expect(
      apiRequest("defs/latest", {
        auth: "none",
        timeoutMs: 1_000,
        timeoutMessage: "Спеціальний таймаут",
      }),
    ).rejects.toEqual(new ApiError(408, "Спеціальний таймаут"));

    await vi.advanceTimersByTimeAsync(1_000);
    await expectation;
  });

  it("does not map external abort to 408", async () => {
    const controller = new AbortController();
    const expectation = expect(
      apiRequest("arts?page=1", {
        auth: "none",
        signal: controller.signal,
        timeoutMs: 60_000,
      }),
    ).rejects.toSatisfy((error: unknown) => {
      expect(error).not.toBeInstanceOf(ApiError);
      expect(error).toMatchObject({ name: "AbortError" });
      return true;
    });

    controller.abort();
    await expectation;
  });
});
