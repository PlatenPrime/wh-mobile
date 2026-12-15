import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  type SkladPreference,
  SKLAD_PREFERENCE_OPTIONS,
} from "@/constants/sklad";
import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "sklad-preference";
const DEFAULT_PREFERENCE: SkladPreference = "both";

function isSkladPreference(value: unknown): value is SkladPreference {
  return (
    typeof value === "string" &&
    (SKLAD_PREFERENCE_OPTIONS as string[]).includes(value)
  );
}

export function useSkladPreference() {
  const [preference, setPreferenceState] =
    useState<SkladPreference>(DEFAULT_PREFERENCE);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (!cancelled && isSkladPreference(raw)) {
          setPreferenceState(raw);
        }
      } finally {
        if (!cancelled) {
          setIsReady(true);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const setPreference = useCallback(async (next: SkladPreference) => {
    setPreferenceState(next);
    await AsyncStorage.setItem(STORAGE_KEY, next);
  }, []);

  return { preference, setPreference, isReady };
}
