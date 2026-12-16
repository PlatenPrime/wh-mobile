import { ThemedText } from "@/components/themed/themed-text";
import { ThemedPressable } from "@/components/themed";
import NetInfo from "@react-native-community/netinfo";
import { useQueryClient } from "@tanstack/react-query";
import { useCallback, useEffect, useState } from "react";
import { View } from "react-native";

/**
 * Visible strip when the device reports no network.
 * Retry refetches active React Query observers (no offline mutation queue).
 */
export function OfflineBanner() {
  const queryClient = useQueryClient();
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      setIsOffline(state.isConnected === false);
    });

    void NetInfo.fetch().then((state) => {
      setIsOffline(state.isConnected === false);
    });

    return unsubscribe;
  }, []);

  const handleRetry = useCallback(() => {
    void queryClient.refetchQueries({ type: "active" });
  }, [queryClient]);

  if (!isOffline) {
    return null;
  }

  return (
    <View
      accessibilityRole="alert"
      accessibilityLabel="Немає мережі"
      className="flex-row items-center justify-between gap-3 border-b border-warning-500/40 bg-warning-500/15 px-3 py-2"
    >
      <ThemedText type="default" className="min-w-0 flex-1 text-sm">
        Немає мережі. Збереження не піде, поки звʼязок не зʼявиться.
      </ThemedText>
      <ThemedPressable
        onPress={handleRetry}
        accessibilityRole="button"
        accessibilityLabel="Повторити"
        className="rounded-md border border-outline-100 bg-background-0/90 px-3 py-1.5"
      >
        <ThemedText type="defaultSemiBold" className="text-sm">
          Повторити
        </ThemedText>
      </ThemedPressable>
    </View>
  );
}
