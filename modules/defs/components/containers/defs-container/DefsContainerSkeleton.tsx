import { View } from "react-native";
import { ThemedText } from "@/components/themed/themed-text";
import { DefsStatsSkeleton } from "@/modules/defs/components/elements/defs-stats/DefsStatsSkeleton";
import { DefsGridSkeleton } from "@/modules/defs/components/lists/defs-grid/DefsGridSkeleton";

export function DefsContainerSkeleton() {
  return (
    <View className="gap-2">
      <ThemedText type="default" className="py-2 text-center opacity-70">
        Триває розрахунок дефіцитів…
      </ThemedText>
      <DefsStatsSkeleton />
      <DefsGridSkeleton />
    </View>
  );
}
