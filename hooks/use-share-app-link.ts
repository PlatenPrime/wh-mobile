import { useCallback } from "react";
import { Share } from "react-native";

/**
 * Shares an app deep link via the system share sheet.
 * User cancellation is ignored (not treated as an error).
 */
export function useShareAppLink() {
  return useCallback(async (url: string) => {
    try {
      await Share.share({ message: url });
    } catch {
      // Share can reject on cancel on some platforms; ignore.
    }
  }, []);
}
