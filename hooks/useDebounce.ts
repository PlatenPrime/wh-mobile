import { useEffect, useState } from "react";

/** Shared delay for catalog / list search before the query hits the API. */
export const SEARCH_DEBOUNCE_MS = 500;

export function useDebounce<T>(value: T, delay = SEARCH_DEBOUNCE_MS): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);

  return debounced;
}
