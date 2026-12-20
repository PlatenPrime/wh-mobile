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
  label?: string;
  isError?: boolean;
  iconFamily?: IconFamily;
}

export function PosInfoItem({
  icon,
  value,
  label,
  isError,
  iconFamily = "MaterialIcons",
}: PosInfoItemProps) {
  const iconColor = useIconColor();
  const displayValue =
    typeof value === "number" ? formatDisplayNumber(value) : value;

  return (
    <ThemedBox
      className={`items-center justify-center gap-0.5 rounded-2xl px-1 py-1.5 ${
        isError ? "bg-error-50" : "bg-background-100/50"
      }`}
    >
      {label ? (
        <ThemedText type="label" numberOfLines={1}>
          {label}
        </ThemedText>
      ) : null}
      <ThemedBox className="flex-row items-center justify-center gap-1">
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
    </ThemedBox>
  );
}
