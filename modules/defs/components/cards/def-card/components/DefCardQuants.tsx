import { ThemedIcon } from "@/components/themed";
import { ThemedText } from "@/components/themed/themed-text";
import { useIconColor } from "@/hooks/use-icon-color";
import type { DeficitItem } from "@/modules/defs/api/types/dto";
import { formatDisplayNumber } from "@/utils/format-display-number";
import { View } from "react-native";

interface DefCardQuantsProps {
  defItem: DeficitItem;
}

export function DefCardQuants({ defItem }: DefCardQuantsProps) {
  const iconColor = useIconColor();
  const isCritical = defItem.status === "critical";
  const isQuantZero = defItem.quant === 0;

  return (
    <View className="gap-1 px-2 pb-2">
      <View
        className="flex-row items-center justify-between border-b border-outline-50 pb-1"
        accessibilityLabel={`Сайт: ${formatDisplayNumber(defItem.sharikQuant)}`}
      >
        <ThemedIcon
          family="MaterialIcons"
          name="language"
          size={16}
          color={iconColor}
        />
        <ThemedText className="text-sm font-medium">
          {formatDisplayNumber(defItem.sharikQuant)}
        </ThemedText>
      </View>
      <View
        className="flex-row items-center justify-between border-b border-outline-50 pb-1"
        accessibilityLabel={`Запаси: ${formatDisplayNumber(defItem.quant)}`}
      >
        <ThemedIcon
          family="MaterialIcons"
          name="warehouse"
          size={16}
          color={iconColor}
        />
        <ThemedText
          className={`text-sm font-medium ${isQuantZero ? "text-error-600 dark:text-error-400" : ""}`}
        >
          {formatDisplayNumber(defItem.quant)}
        </ThemedText>
      </View>
      <View
        className="flex-row items-center justify-between border-b border-outline-50 pb-1"
        accessibilityLabel={`Вітрина: ${formatDisplayNumber(defItem.difQuant)}`}
      >
        <ThemedIcon
          family="MaterialIcons"
          name="storefront"
          size={16}
          color={iconColor}
        />
        <ThemedText
          className={`text-sm font-medium ${
            isCritical
              ? "text-error-600 dark:text-error-400"
              : "text-warning-600 dark:text-warning-400"
          }`}
        >
          {formatDisplayNumber(defItem.difQuant)}
        </ThemedText>
      </View>
    </View>
  );
}
