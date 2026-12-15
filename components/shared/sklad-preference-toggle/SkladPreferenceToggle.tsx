import {
  ThemedBox,
  ThemedHStack,
  ThemedPressable,
  ThemedText,
} from "@/components/themed";
import {
  SKLAD_PREFERENCE_LABELS,
  SKLAD_PREFERENCE_OPTIONS,
  type SkladPreference,
} from "@/constants/sklad";

interface SkladPreferenceToggleProps {
  value: SkladPreference;
  onChange: (value: SkladPreference) => void;
}

export function SkladPreferenceToggle({
  value,
  onChange,
}: SkladPreferenceToggleProps) {
  return (
    <ThemedBox className="gap-1.5">
      <ThemedText type="default" className="text-xs opacity-70">
        Склад
      </ThemedText>
      <ThemedHStack className="gap-2">
        {SKLAD_PREFERENCE_OPTIONS.map((option) => {
          const isSelected = value === option;
          return (
            <ThemedPressable
              key={option}
              onPress={() => onChange(option)}
              className={`flex-1 items-center rounded-md border px-2 py-2 ${
                isSelected
                  ? "border-info-500 bg-info-50/25"
                  : "border-outline-50 bg-background-50"
              }`}
            >
              <ThemedText
                type="default"
                className={`text-sm ${
                  isSelected ? "text-info-700" : "text-typography-900"
                }`}
              >
                {SKLAD_PREFERENCE_LABELS[option]}
              </ThemedText>
            </ThemedPressable>
          );
        })}
      </ThemedHStack>
    </ThemedBox>
  );
}
