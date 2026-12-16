import { ThemedText } from "@/components/themed/themed-text";
import { ThemedIcon } from "@/components/themed";
import { SemanticColors } from "@/constants/theme";
import * as Clipboard from "expo-clipboard";
import * as Haptics from "expo-haptics";
import { Pressable, View } from "react-native";

interface ArtBarProps {
  bar?: string;
}

export function ArtBar({ bar }: ArtBarProps) {
  const trimmed = bar?.trim() ?? "";
  const hasBar = trimmed.length > 0;
  const iconColor = SemanticColors.icon.orange;

  const handleLongPress = async () => {
    if (!hasBar) return;
    await Clipboard.setStringAsync(trimmed);
    void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  const content = (
    <>
      <ThemedIcon
        family="MaterialIcons"
        name="qr-code-2"
        size={16}
        color={iconColor}
      />
      <ThemedText
        type="default"
        className={`flex-1 text-sm ${hasBar ? "" : "text-typography-500"}`}
        numberOfLines={1}
      >
        {hasBar ? trimmed : "штрихкод не задано"}
      </ThemedText>
    </>
  );

  if (!hasBar) {
    return <View className="flex-row items-center gap-2">{content}</View>;
  }

  return (
    <Pressable
      onLongPress={handleLongPress}
      delayLongPress={400}
      accessibilityRole="button"
      accessibilityLabel={`Штрихкод: ${trimmed}`}
      accessibilityHint="Утримуйте, щоб скопіювати штрихкод"
      className="flex-row items-center gap-2"
    >
      {content}
    </Pressable>
  );
}
