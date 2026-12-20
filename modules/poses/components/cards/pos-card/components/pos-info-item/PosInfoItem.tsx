import { ThemedText } from "@/components/themed/themed-text";
import { ThemedBox } from "@/components/themed";
import { ThemedIcon } from "@/components/themed";
import type { IconFamily } from "@/components/types";
import { SemanticColors } from "@/constants/theme";
import { useIconColor } from "@/hooks/use-icon-color";
import { formatDisplayNumber } from "@/utils/format-display-number";

interface PosInfoItemProps {
  icon: string;
  value: string | number;
  isError?: boolean;
  iconFamily?: IconFamily;
  accessibilityLabel?: string;
}

export function PosInfoItem({
  icon,
  value,
  isError,
  iconFamily = "MaterialIcons",
  accessibilityLabel,
}: PosInfoItemProps) {
  const iconColor = useIconColor();
  const displayValue =
    typeof value === "number" ? formatDisplayNumber(value) : value;

  return (
    <ThemedBox
      accessibilityLabel={
        accessibilityLabel
          ? `${accessibilityLabel}: ${displayValue}`
          : undefined
      }
      className={`flex-row items-center justify-center gap-1 rounded-2xl px-1 py-1.5 ${
        isError ? "bg-error-50" : "bg-background-100/50"
      }`}
    >
      <ThemedIcon
        family={iconFamily}
        name={icon}
        size="sm"
        color={isError ? SemanticColors.destructive : iconColor}
      />
      <ThemedText
        type="bodyStrong"
        className={isError ? "text-error-600" : undefined}
        numberOfLines={1}
      >
        {displayValue}
      </ThemedText>
    </ThemedBox>
  );
}
