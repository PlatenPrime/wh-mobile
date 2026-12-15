import type { Def } from "@/modules/defs/api/types/dto";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "defs-latest-snapshot";

function isDefSnapshot(value: unknown): value is Def {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const candidate = value as Partial<Def>;
  return (
    typeof candidate.calculatedAt === "string" &&
    typeof candidate.total === "number" &&
    typeof candidate.result === "object" &&
    candidate.result !== null
  );
}

async function readSnapshot(): Promise<Def | null> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return null;
    }
    const parsed = JSON.parse(raw) as unknown;
    return isDefSnapshot(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

async function writeSnapshot(defs: Def): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(defs));
}

export function useLatestDefsSnapshot() {
  const [snapshot, setSnapshot] = useState<Def | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      const stored = await readSnapshot();
      if (!cancelled) {
        setSnapshot(stored);
        setIsReady(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const saveSnapshot = useCallback(async (defs: Def) => {
    setSnapshot(defs);
    await writeSnapshot(defs);
  }, []);

  return { snapshot, isReady, saveSnapshot };
}
