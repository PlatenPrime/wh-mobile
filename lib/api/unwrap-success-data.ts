import { ApiError } from "./api-error";
import { unwrapData } from "./unwrap-data";

/**
 * Accepts either a bare payload or `{ success, data }` / `{ data }` envelope.
 * Used where the backend is inconsistent (e.g. poses by artikul).
 */
export function unwrapSuccessData<T>(
  response: unknown,
  errorMessage = "Некоректна відповідь сервера: відсутнє поле data",
): T {
  if (
    typeof response === "object" &&
    response !== null &&
    "success" in response &&
    "data" in response
  ) {
    return unwrapData<T>(response, errorMessage);
  }

  if (
    typeof response === "object" &&
    response !== null &&
    "data" in response &&
    !("exists" in response)
  ) {
    const data = (response as { data: unknown }).data;
    if (data !== undefined && data !== null) {
      return data as T;
    }
    throw new ApiError(502, errorMessage, response);
  }

  // Already unwrapped domain payload
  if (response !== undefined && response !== null) {
    return response as T;
  }

  throw new ApiError(502, errorMessage, response);
}
