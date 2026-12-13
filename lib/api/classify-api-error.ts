import {
  getErrorMessage,
  isAuthError,
  isRoleError,
  type ErrorCode,
} from "@/modules/auth/types/errors";

import { ApiError, isApiError } from "./api-error";

export type ApiErrorKind =
  | "forbidden"
  | "not_found"
  | "network"
  | "server"
  | "timeout"
  | "unauthorized"
  | "unknown";

export interface ClassifiedApiError {
  kind: ApiErrorKind;
  title: string;
  message: string;
  retryable: boolean;
}

const TITLES: Record<ApiErrorKind, string> = {
  forbidden: "Доступ заборонено",
  not_found: "Не знайдено",
  network: "Немає з'єднання",
  server: "Сервер недоступний",
  timeout: "Час очікування вичерпано",
  unauthorized: "Потрібен вхід",
  unknown: "Помилка завантаження",
};

const FALLBACK_MESSAGES: Record<ApiErrorKind, string> = {
  forbidden: "У вас недостатньо прав для цієї дії.",
  not_found: "Ресурс не знайдено або був видалений.",
  network: "Перевірте інтернет-з'єднання і спробуйте ще раз.",
  server: "Сервер тимчасово недоступний. Спробуйте пізніше.",
  timeout: "Запит зайняв занадто багато часу. Спробуйте ще раз.",
  unauthorized: "Будь ласка, увійдіть в систему ще раз.",
  unknown: "Не вдалося завантажити дані. Спробуйте ще раз.",
};

function messageFromCode(code: string | undefined): string | undefined {
  if (!code) {
    return undefined;
  }
  if (isRoleError(code) || isAuthError(code)) {
    return getErrorMessage(code as ErrorCode);
  }
  return undefined;
}

function isNetworkFailure(error: unknown): boolean {
  if (!(error instanceof Error)) {
    return false;
  }
  const message = error.message.toLowerCase();
  return (
    error.name === "TypeError" ||
    message.includes("network request failed") ||
    message.includes("failed to fetch") ||
    message.includes("network error") ||
    message.includes("internet connection")
  );
}

function classifyApiErrorStatus(status: number): ApiErrorKind | null {
  if (status === 0) {
    return "network";
  }
  if (status === 401) {
    return "unauthorized";
  }
  if (status === 403) {
    return "forbidden";
  }
  if (status === 404) {
    return "not_found";
  }
  if (status === 408) {
    return "timeout";
  }
  if (status >= 500) {
    return "server";
  }
  return null;
}

function buildClassified(
  kind: ApiErrorKind,
  message?: string,
  retryableOverride?: boolean,
): ClassifiedApiError {
  const retryable =
    retryableOverride ??
    (kind === "network" ||
      kind === "server" ||
      kind === "timeout" ||
      kind === "unknown");

  return {
    kind,
    title: TITLES[kind],
    message: message?.trim() || FALLBACK_MESSAGES[kind],
    retryable,
  };
}

/**
 * Maps thrown API / network errors to a stable UI kind with UA copy.
 */
export function classifyApiError(error: unknown): ClassifiedApiError {
  if (isApiError(error)) {
    const kindFromStatus = classifyApiErrorStatus(error.status);
    if (kindFromStatus) {
      const coded = messageFromCode(error.code);
      // Prefer coded auth/role messages; for network (status 0) use UA fallback.
      const message =
        kindFromStatus === "network"
          ? FALLBACK_MESSAGES.network
          : (coded ??
            (error.message && !looksLikeEnglishFallback(error.message)
              ? error.message
              : undefined));
      return buildClassified(
        kindFromStatus,
        message,
        kindFromStatus === "forbidden" || kindFromStatus === "unauthorized"
          ? false
          : kindFromStatus === "not_found"
            ? false
            : undefined,
      );
    }

    return buildClassified(
      "unknown",
      messageFromCode(error.code) ??
        (looksLikeEnglishFallback(error.message) ? undefined : error.message),
    );
  }

  if (isNetworkFailure(error)) {
    return buildClassified("network");
  }

  if (error instanceof Error && error.message.trim()) {
    return buildClassified(
      "unknown",
      looksLikeEnglishFallback(error.message) ? undefined : error.message,
    );
  }

  return buildClassified("unknown");
}

/** English service fallbacks should not surface in UI. */
function looksLikeEnglishFallback(message: string): boolean {
  return /^failed to fetch/i.test(message) || /^request failed$/i.test(message);
}

export function isRetryableApiError(error: unknown): boolean {
  return classifyApiError(error).retryable;
}
