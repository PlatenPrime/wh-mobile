import { View } from "react-native";
import { ThemedText } from "@/components/themed/themed-text";

export function DefsGridEmpty() {
  return (
    <View className="flex-1 items-center justify-center py-12">
      <ThemedText type="title" className="mb-2 text-lg font-medium">
        Немає дефіцитів
      </ThemedText>
      <ThemedText type="default" className="text-sm opacity-70">
        Всі артикули в нормі
      </ThemedText>
    </View>
  );
}
