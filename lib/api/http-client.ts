import { SERVER_URL } from "@/constants/server";
import { getItem } from "@/modules/auth/utils/storage";

import { ApiError } from "./api-error";
import { logApiError } from "./api-error-journal";
import { parseResponseBody } from "./parse-response-body";

export type ApiAuth = "optional" | "none" | { token: string };

/** Default client-side abort for every `apiRequest` (override per call). */
export const DEFAULT_API_TIMEOUT_MS = 15_000;

const DEFAULT_TIMEOUT_MESSAGE = "Сервер не відповів. Спробуйте ще раз.";

type UnauthorizedHandler = () => void;

let unauthorizedHandler: UnauthorizedHandler | null = null;
let unauthorizedInFlight = false;

/**
 * Register a callback for HTTP 401 on authenticated requests.
 * AuthProvider should wire this to logout. Pass `null` on unmount.
 */
export function setUnauthorizedHandler(
  handler: UnauthorizedHandler | null,
): void {
  unauthorizedHandler = handler;
  if (!handler) {
    unauthorizedInFlight = false;
  }
}

/**
 * Release the 401 lock after logout finishes (or when the handler is cleared).
 * Parallel 401s during logout stay coalesced until AuthProvider calls this.
 */
export function clearUnauthorizedLock(): void {
  unauthorizedInFlight = false;
}

function notifyUnauthorized(): void {
  if (!unauthorizedHandler || unauthorizedInFlight) {
    return;
  }
  unauthorizedInFlight = true;
  try {
    unauthorizedHandler();
  } catch (error) {
    // Sync failure — allow a later 401 to retry logout.
    unauthorizedInFlight = false;
    throw error;
  }
  // Lock stays until clearUnauthorizedLock() after logout completes.
}

export interface ApiRequestOptions {
  method?: string;
  body?: unknown;
  headers?: HeadersInit;
  signal?: AbortSignal;
  /** Client timeout in ms (default: `DEFAULT_API_TIMEOUT_MS`). Merged with `signal`. */
  timeoutMs?: number;
  /**
   * Auth strategy:
   * - `optional` (default) — Bearer from auth storage if present
   * - `none` — no Authorization header
   * - `{ token }` — use the given token
   */
  auth?: ApiAuth;
  /** Fallback message when the error body has no `message`. */
  errorMessage?: string;
  /** Message when `timeoutMs` fires (not an external abort). */
  timeoutMessage?: string;
}

function createCombinedSignal(
  timeoutMs: number,
  external?: AbortSignal,
): { signal: AbortSignal; cleanup: () => void; timedOut: () => boolean } {
  const controller = new AbortController();
  let didTimeout = false;

  const timeoutId = setTimeout(() => {
    didTimeout = true;
    controller.abort();
  }, timeoutMs);

  const onExternalAbort = () => {
    // External won: cancel pending timeout so it cannot set didTimeout later.
    clearTimeout(timeoutId);
    controller.abort();
  };

  if (external) {
    if (external.aborted) {
      clearTimeout(timeoutId);
      controller.abort();
    } else {
      external.addEventListener("abort", onExternalAbort, { once: true });
    }
  }

  return {
    signal: controller.signal,
    cleanup: () => {
      clearTimeout(timeoutId);
      external?.removeEventListener("abort", onExternalAbort);
    },
    // True iff our timer fired first — ignore whether external is also aborted now.
    timedOut: () => didTimeout,
  };
}

function readErrorMessage(data: unknown, fallback: string): string {
  if (
    typeof data === "object" &&
    data !== null &&
    "message" in data &&
    typeof (data as { message: unknown }).message === "string"
  ) {
    return (data as { message: string }).message;
  }
  return fallback;
}

async function resolveAuthHeader(auth: ApiAuth): Promise<string | undefined> {
  if (auth === "none") {
    return undefined;
  }
  if (typeof auth === "object" && "token" in auth) {
    return `Bearer ${auth.token}`;
  }
  const token = await getItem("auth_token");
  return token ? `Bearer ${token}` : undefined;
}

/**
 * Shared HTTP client for backend API calls.
 * Path is relative to `SERVER_URL` (e.g. `arts?page=1` or `asks/${id}`).
 */
export async function apiRequest<T>(
  path: string,
  options: ApiRequestOptions = {},
): Promise<T> {
  const {
    method = "GET",
    body,
    headers: extraHeaders,
    signal: externalSignal,
    timeoutMs = DEFAULT_API_TIMEOUT_MS,
    auth = "optional",
    errorMessage = "Request failed",
    timeoutMessage = DEFAULT_TIMEOUT_MESSAGE,
  } = options;

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (extraHeaders) {
    const normalized = new Headers(extraHeaders);
    normalized.forEach((value, key) => {
      headers[key] = value;
    });
  }

  const authorization = await resolveAuthHeader(auth);
  if (authorization) {
    headers.Authorization = authorization;
  }

  const combined = createCombinedSignal(timeoutMs, externalSignal);
  const signal = combined.signal;

  try {
    const res = await fetch(`${SERVER_URL}${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      signal,
    });

    const text = await res.text();
    const data = parseResponseBody(text, res.ok, errorMessage);

    if (!res.ok) {
      if (res.status === 401 && auth !== "none") {
        notifyUnauthorized();
      }
      const message = readErrorMessage(data, errorMessage);
      logApiError({ method, path, status: res.status, message });
      throw new ApiError(res.status, message, data);
    }

    return data as T;
  } catch (error) {
    if (combined.timedOut()) {
      logApiError({
        method,
        path,
        status: 408,
        message: timeoutMessage,
      });
      throw new ApiError(408, timeoutMessage);
    }
    if (error instanceof ApiError) {
      throw error;
    }
    // Normalize transport failures so UI can classify offline vs HTTP errors.
    if (isLikelyNetworkFailure(error)) {
      const message =
        "Немає з'єднання з мережею. Перевірте інтернет і спробуйте ще раз.";
      logApiError({ method, path, status: 0, message });
      throw new ApiError(0, message);
    }
    throw error;
  } finally {
    combined.cleanup();
  }
}

function isLikelyNetworkFailure(error: unknown): boolean {
  if (!(error instanceof Error)) {
    return false;
  }
  const message = error.message.toLowerCase();
  return (
    error.name === "TypeError" ||
    message.includes("network request failed") ||
    message.includes("failed to fetch") ||
    message.includes("network error")
  );
}
