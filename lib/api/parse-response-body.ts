import { ApiError } from "./api-error";

/**
 * Empty / whitespace body → `null` (valid for 204 / message-less 200).
 * Non-empty invalid JSON on success → throw (do not silently coerce to null).
 * Non-empty invalid JSON on error → `null` body (status still drives ApiError).
 */
export function parseResponseBody(
  text: string,
  isOk: boolean,
  errorMessage: string,
): unknown {
  const trimmed = text.trim();
  if (!trimmed) {
    return null;
  }

  try {
    return JSON.parse(trimmed) as unknown;
  } catch {
    if (!isOk) {
      return null;
    }
    throw new ApiError(
      502,
      "Сервер повернув некоректну відповідь (очікувався JSON).",
      { raw: trimmed, fallback: errorMessage },
    );
  }
}
