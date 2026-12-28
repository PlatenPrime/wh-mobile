import { ThemedIcon, ThemedPressable, ThemedText } from "@/components/themed";
import { sklads } from "@/constants/sklad";
import { SemanticColors } from "@/constants/theme";
import { useIconColor } from "@/hooks/use-icon-color";

interface BoxScanSkladPickerProps {
  sklad: string;
  theme: "light" | "dark";
  isBusy: boolean;
  onSkladChange: (value: string) => void;
}

export function BoxScanSkladPicker({
  sklad,
  theme,
  isBusy,
  onSkladChange,
}: BoxScanSkladPickerProps) {
  const iconColor = useIconColor();

  return (
    <>
      {Object.entries(sklads).map(([key, label]) => {
        const isSelected = sklad === key;
        return (
          <ThemedPressable
            key={key}
            onPress={() => !isBusy && onSkladChange(key)}
            className={`flex-row items-center justify-between rounded-2xl border p-3 ${
              isSelected
                ? "border-info-500 bg-info-50/25"
                : "border-outline-50 bg-background-0"
            }`}
            disabled={isBusy}
          >
            <ThemedText type="body">{label}</ThemedText>
            <ThemedIcon
              family="MaterialIcons"
              name={
                isSelected ? "radio-button-checked" : "radio-button-unchecked"
              }
              size={20}
              color={isSelected ? SemanticColors.info[theme] : iconColor}
            />
          </ThemedPressable>
        );
      })}
    </>
  );
}
