import { ThemedBox } from "@/components/themed";
import { ThemedView } from "@/components/themed/themed-view";
import { View } from "react-native";

export function DefsStatsSkeleton() {
  return (
    <View className="gap-2">
      <ThemedBox
        className="rounded bg-secondary-300"
        style={{ width: 180, height: 16 }}
      />
      <View className="flex-row gap-2">
        {[1, 2, 3].map((i) => (
          <ThemedView
            key={i}
            className="flex-1 rounded-2xl border border-info-400/45 bg-background-0 p-2"
          >
            <View className="flex-row justify-between">
              <ThemedBox
                className="rounded bg-secondary-300"
                style={{ width: 64, height: 16 }}
              />
              <ThemedBox
                className="rounded bg-secondary-300"
                style={{ width: 32, height: 16 }}
              />
            </View>
          </ThemedView>
        ))}
      </View>
    </View>
  );
}
