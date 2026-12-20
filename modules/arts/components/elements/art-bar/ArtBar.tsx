import { MetaRow } from "@/components/shared/meta-row";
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
    <MetaRow
      label="Штрихкод"
      value={hasBar ? trimmed : "не задано"}
      valueClassName={hasBar ? undefined : "text-typography-500"}
      icon={{
        family: "MaterialIcons",
        name: "qr-code-2",
        color: iconColor,
      }}
    />
  );

  if (!hasBar) {
    return <View>{content}</View>;
  }

  return (
    <Pressable
      onLongPress={handleLongPress}
      delayLongPress={400}
      accessibilityRole="button"
      accessibilityLabel={`Штрихкод: ${trimmed}`}
      accessibilityHint="Утримуйте, щоб скопіювати штрихкод"
    >
      {content}
    </Pressable>
  );
}
