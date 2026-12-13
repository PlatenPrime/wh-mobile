import { ApiError } from "./api-error";

/**
 * Reads `{ data: T }` from an API envelope. Throws if missing or nullish.
 */
export function unwrapData<T>(
  response: unknown,
  errorMessage = "Некоректна відповідь сервера: відсутнє поле data",
): T {
  if (
    typeof response === "object" &&
    response !== null &&
    "data" in response &&
    (response as { data: unknown }).data !== undefined &&
    (response as { data: unknown }).data !== null
  ) {
    return (response as { data: T }).data;
  }

  throw new ApiError(502, errorMessage, response);
}
