import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { getItem } from "@/modules/auth/utils/storage";

import { ApiError } from "./api-error";
import { logApiError } from "./api-error-journal";
import { DEFAULT_API_TIMEOUT_MS, apiRequest } from "./http-client";

vi.mock("@/modules/auth/utils/storage", () => ({
  getItem: vi.fn(async () => null),
}));

vi.mock("./api-error-journal", () => ({
  logApiError: vi.fn(),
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

    expect(logApiError).toHaveBeenCalledWith({
      method: "GET",
      path: "arts?page=1",
      status: 408,
      message: "Сервер не відповів. Спробуйте ще раз.",
    });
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

    expect(logApiError).toHaveBeenCalledWith({
      method: "GET",
      path: "defs/latest",
      status: 408,
      message: "Спеціальний таймаут",
    });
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

    expect(logApiError).not.toHaveBeenCalled();
  });
});

describe("apiRequest error journal", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.clearAllMocks();
  });

  it("journals HTTP errors with method, path, status, message", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(
        async () =>
          new Response(JSON.stringify({ message: "Not found" }), {
            status: 404,
            headers: { "Content-Type": "application/json" },
          }),
      ),
    );

    await expect(
      apiRequest("arts/missing", {
        method: "DELETE",
        auth: "none",
        errorMessage: "Delete failed",
      }),
    ).rejects.toEqual(new ApiError(404, "Not found", { message: "Not found" }));

    expect(logApiError).toHaveBeenCalledWith({
      method: "DELETE",
      path: "arts/missing",
      status: 404,
      message: "Not found",
    });
    expect(logApiError).toHaveBeenCalledTimes(1);
  });

  it("journals network failures with status 0", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => {
        throw new TypeError("Network request failed");
      }),
    );

    await expect(apiRequest("asks/1", { auth: "none" })).rejects.toEqual(
      new ApiError(
        0,
        "Немає з'єднання з мережею. Перевірте інтернет і спробуйте ще раз.",
      ),
    );

    expect(logApiError).toHaveBeenCalledWith({
      method: "GET",
      path: "asks/1",
      status: 0,
      message:
        "Немає з'єднання з мережею. Перевірте інтернет і спробуйте ще раз.",
    });
  });
});

describe("apiRequest auth header", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.clearAllMocks();
  });

  it("sends Bearer token from auth storage", async () => {
    vi.mocked(getItem).mockResolvedValueOnce("session-token");
    const fetchMock = vi.fn(
      async () =>
        new Response(JSON.stringify({ ok: true }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }),
    );
    vi.stubGlobal("fetch", fetchMock);

    await apiRequest("arts?page=1");

    expect(getItem).toHaveBeenCalledWith("auth_token");
    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining("arts?page=1"),
      expect.objectContaining({
        headers: expect.objectContaining({
          Authorization: "Bearer session-token",
        }),
      }),
    );
  });
});
