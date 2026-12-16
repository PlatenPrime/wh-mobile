import AsyncStorage from "@react-native-async-storage/async-storage";
import { useCallback, useEffect, useState } from "react";

/**
 * Persist a form draft in AsyncStorage for the lifetime of the form session.
 * Never store tokens or credentials here.
 */
export function useFormDraft<T extends Record<string, unknown>>(
  storageKey: string,
) {
  const [draft, setDraft] = useState<T | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

    void (async () => {
      try {
        const raw = await AsyncStorage.getItem(storageKey);
        if (!cancelled && raw) {
          const parsed = JSON.parse(raw) as unknown;
          if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
            setDraft(parsed as T);
          }
        }
      } catch {
        // Corrupt draft — ignore and start fresh.
      } finally {
        if (!cancelled) {
          setIsReady(true);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [storageKey]);

  const saveDraft = useCallback(
    async (value: T) => {
      setDraft(value);
      await AsyncStorage.setItem(storageKey, JSON.stringify(value));
    },
    [storageKey],
  );

  const clearDraft = useCallback(async () => {
    setDraft(null);
    await AsyncStorage.removeItem(storageKey);
  }, [storageKey]);

  return { draft, isReady, saveDraft, clearDraft };
}
