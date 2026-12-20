import { FilterChip } from "@/components/shared/filter-chip";
import { ThemedBox, ThemedHStack, ThemedText } from "@/components/themed";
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
      <ThemedText type="label">Склад</ThemedText>
      <ThemedHStack className="gap-2">
        {SKLAD_PREFERENCE_OPTIONS.map((option) => (
          <FilterChip
            key={option}
            label={SKLAD_PREFERENCE_LABELS[option]}
            isActive={value === option}
            onPress={() => onChange(option)}
            className="flex-1"
          />
        ))}
      </ThemedHStack>
    </ThemedBox>
  );
}
