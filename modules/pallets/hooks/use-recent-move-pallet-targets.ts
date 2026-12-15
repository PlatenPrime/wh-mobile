import AsyncStorage from "@react-native-async-storage/async-storage";
import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "recent-move-pallet-targets";
const MAX_RECENT = 5;

export interface RecentMovePalletTarget {
  id: string;
  title: string;
}

async function readTargets(): Promise<RecentMovePalletTarget[]> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.filter(
      (item): item is RecentMovePalletTarget =>
        typeof item === "object" &&
        item !== null &&
        typeof (item as RecentMovePalletTarget).id === "string" &&
        typeof (item as RecentMovePalletTarget).title === "string",
    );
  } catch {
    return [];
  }
}

async function writeTargets(targets: RecentMovePalletTarget[]): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(targets));
}

export function useRecentMovePalletTargets() {
  const [recents, setRecents] = useState<RecentMovePalletTarget[]>([]);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      const stored = await readTargets();
      if (!cancelled) {
        setRecents(stored);
        setIsReady(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const pushRecent = useCallback(async (target: RecentMovePalletTarget) => {
    setRecents((prev) => {
      const next = [
        target,
        ...prev.filter((item) => item.id !== target.id),
      ].slice(0, MAX_RECENT);
      void writeTargets(next);
      return next;
    });
  }, []);

  return { recents, isReady, pushRecent };
}
