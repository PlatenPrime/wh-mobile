import { useCallback, useEffect, useState } from "react";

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

/**
 * Debounce with an immediate flush (e.g. search return key).
 * Does not change the return shape of `useDebounce`.
 */
export function useFlushableDebounce<T>(
  value: T,
  delay = SEARCH_DEBOUNCE_MS,
): { debounced: T; flush: () => void } {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);

  const flush = useCallback(() => {
    setDebounced(value);
  }, [value]);

  return { debounced, flush };
}
