import { ThemedText } from "@/components/themed/themed-text";
import { Image } from "expo-image";
import { View } from "react-native";

export function HomeLogoView() {
  return (
    <View className="items-center gap-4">
      <Image
        source={require("@/assets/images/logo-btw.jpg")}
        style={{ width: 220, height: 220, borderRadius: 12 }}
        contentFit="contain"
      />
      <ThemedText
        type="title"
        className="text-center text-3xl font-bold tracking-tight"
      >
        BTrade Warehouse App
      </ThemedText>
      <ThemedText
        type="default"
        className="text-center text-base text-typography-500"
      >
        Warehouse Management
      </ThemedText>
    </View>
  );
}
