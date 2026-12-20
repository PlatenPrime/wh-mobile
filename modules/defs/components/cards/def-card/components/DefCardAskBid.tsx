import { ThemedIcon } from "@/components/themed";
import { ThemedText } from "@/components/themed/themed-text";
import { useThemeColors } from "@/hooks/use-theme-colors";
import { formatDateTime } from "@/modules/asks/utils/format-date";
import type { ExistingAsk } from "@/modules/defs/api/types/dto";
import { useRouter } from "expo-router";
import { Pressable, View } from "react-native";

interface DefCardAskBidProps {
  ask: ExistingAsk;
}

export function DefCardAskBid({ ask }: DefCardAskBidProps) {
  const router = useRouter();
  const colors = useThemeColors();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Відкрити заявку"
      onPress={() => {
        router.push(`/(tabs)/refiling/asks/${ask._id}`);
      }}
      className="rounded-2xl border border-info-400/50 bg-primary-500/10 p-2"
    >
      <View className="flex-row items-center gap-2">
        <ThemedIcon
          family="MaterialIcons"
          name="person"
          size={16}
          color={colors.primary}
        />
        <ThemedText type="body">{ask.askerName}</ThemedText>
      </View>
      <View className="flex-row items-center gap-2">
        <ThemedIcon
          family="MaterialIcons"
          name="calendar-month"
          size={16}
          color={colors.primary}
        />
        <ThemedText type="caption">{formatDateTime(ask.createdAt)}</ThemedText>
      </View>
      <ThemedText type="label" className="mt-1 text-info-600">
        Відкрити заявку →
      </ThemedText>
    </Pressable>
  );
}
