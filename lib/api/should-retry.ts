import { isApiError } from "./api-error";

const MAX_QUERY_RETRIES = 3;

function isLikelyNetworkFailure(error: unknown): boolean {
  if (!(error instanceof Error)) {
    return false;
  }
  const message = error.message.toLowerCase();
  // Match message text only — bare TypeError often means a programming bug.
  return (
    message.includes("network request failed") ||
    message.includes("failed to fetch") ||
    message.includes("network error") ||
    message.includes("internet connection")
  );
}

function isRetryableStatus(status: number): boolean {
  if (status === 0 || status === 408 || status >= 500) {
    return true;
  }
  // Client errors (except timeout) are not transient.
  if (status >= 400 && status < 500) {
    return false;
  }
  return false;
}

/**
 * React Query `retry` predicate: network / timeout / 5xx only, capped attempts.
 * Do not use `isRetryableApiError` here — UI "retry" is wider than auto-retry.
 */
export function shouldRetryQuery(
  failureCount: number,
  error: unknown,
): boolean {
  if (failureCount >= MAX_QUERY_RETRIES) {
    return false;
  }

  if (isApiError(error)) {
    return isRetryableStatus(error.status);
  }

  return isLikelyNetworkFailure(error);
}
