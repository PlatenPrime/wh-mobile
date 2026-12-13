import { unwrapData } from "./unwrap-data";
import { unwrapEntity } from "./unwrap-entity";

/**
 * Soft-404 `{ exists, data }` → `T | null`, or required `{ data }` → `T`
 * (null only when `exists` is present and false / data missing).
 */
export function unwrapEntityOrData<T>(response: unknown): T | null {
  if (
    typeof response === "object" &&
    response !== null &&
    "exists" in response
  ) {
    return unwrapEntity<T>(response);
  }

  return unwrapData<T>(response);
}
