import { useFocusEffect } from "expo-router";
import { useCallback, useEffect, useRef } from "react";
import type { NativeScrollEvent, NativeSyntheticEvent } from "react-native";

type ScrollableHandle = {
  scrollToOffset?: (params: { offset: number; animated?: boolean }) => void;
  scrollTo?: (params: { y?: number; animated?: boolean }) => void;
};

const scrollOffsets = new Map<string, number>();

function applyScrollOffset(
  target: ScrollableHandle | null,
  offset: number,
): void {
  if (!target) {
    return;
  }

  if (typeof target.scrollToOffset === "function") {
    target.scrollToOffset({ offset, animated: false });
    return;
  }

  if (typeof target.scrollTo === "function") {
    target.scrollTo({ y: offset, animated: false });
  }
}

/**
 * Clears a stored scroll offset for a route key (e.g. when search changes).
 */
export function clearPersistedScroll(key: string): void {
  scrollOffsets.delete(key);
}

/**
 * Persists vertical scroll offset across blur/remount for a given route key.
 */
export function usePersistedScroll<T = ScrollableHandle>(key: string) {
  const listRef = useRef<T | null>(null);
  const offsetRef = useRef(scrollOffsets.get(key) ?? 0);
  const keyRef = useRef(key);

  const restore = useCallback((offset: number) => {
    const run = () =>
      applyScrollOffset(listRef.current as ScrollableHandle | null, offset);
    requestAnimationFrame(() => {
      run();
      setTimeout(run, 0);
    });
  }, []);

  useEffect(() => {
    if (keyRef.current === key) {
      return;
    }

    keyRef.current = key;
    const nextOffset = scrollOffsets.get(key) ?? 0;
    offsetRef.current = nextOffset;
    restore(nextOffset);
  }, [key, restore]);

  useFocusEffect(
    useCallback(() => {
      const saved = scrollOffsets.get(key) ?? offsetRef.current;
      offsetRef.current = saved;
      if (saved > 0) {
        restore(saved);
      }

      return () => {
        scrollOffsets.set(key, offsetRef.current);
      };
    }, [key, restore]),
  );

  const onScroll = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const y = event.nativeEvent.contentOffset.y;
      offsetRef.current = y;
      scrollOffsets.set(key, y);
    },
    [key],
  );

  return {
    listRef,
    onScroll,
    scrollEventThrottle: 16 as const,
  };
}
