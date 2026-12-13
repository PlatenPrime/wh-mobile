import { SERVER_URL } from "@/constants/server";
import { getItem } from "@/modules/auth/utils/storage";

import { ApiError } from "./api-error";

export type ApiAuth = "optional" | "none" | { token: string };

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

function notifyUnauthorized(): void {
  if (!unauthorizedHandler || unauthorizedInFlight) {
    return;
  }
  unauthorizedInFlight = true;
  try {
    unauthorizedHandler();
  } finally {
    // Allow a later session expiry after re-login; short debounce covers parallel 401s.
    setTimeout(() => {
      unauthorizedInFlight = false;
    }, 500);
  }
}

export interface ApiRequestOptions {
  method?: string;
  body?: unknown;
  headers?: HeadersInit;
  signal?: AbortSignal;
  /** When set, aborts the request after this many ms (merged with `signal`). */
  timeoutMs?: number;
  /**
   * Auth strategy:
   * - `optional` (default) — Bearer from SecureStore if present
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
    timeoutMs,
    auth = "optional",
    errorMessage = "Request failed",
    timeoutMessage = "Request timed out. Please try again.",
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

  const combined = timeoutMs
    ? createCombinedSignal(timeoutMs, externalSignal)
    : null;
  const signal = combined?.signal ?? externalSignal;

  try {
    const res = await fetch(`${SERVER_URL}${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      signal,
    });

    const text = await res.text();
    let data: unknown = null;
    try {
      data = text ? JSON.parse(text) : null;
    } catch {
      data = null;
    }

    if (!res.ok) {
      if (res.status === 401 && auth !== "none") {
        notifyUnauthorized();
      }
      throw new ApiError(
        res.status,
        readErrorMessage(data, errorMessage),
        data,
      );
    }

    return data as T;
  } catch (error) {
    if (combined?.timedOut()) {
      throw new ApiError(408, timeoutMessage);
    }
    throw error;
  } finally {
    combined?.cleanup();
  }
}
