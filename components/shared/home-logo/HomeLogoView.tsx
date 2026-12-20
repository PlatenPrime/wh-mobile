import { Image } from "expo-image";
import { View } from "react-native";

const HERO_ASPECT_RATIO = 1672 / 941;

export function HomeLogoView() {
  return (
    <View className="w-full overflow-hidden rounded-[20px] border border-info-400/50">
      <Image
        source={require("@/assets/images/hero.webp")}
        accessibilityLabel="BTrade Warehouse App"
        style={{ width: "100%", aspectRatio: HERO_ASPECT_RATIO }}
        contentFit="contain"
      />
    </View>
  );
}
