import { ThemedPressable, ThemedText } from "@/components/themed";
import { cn } from "@/lib/utils";

interface FilterChipProps {
  label: string;
  isActive: boolean;
  onPress: () => void;
  className?: string;
  textStyle?: string;
}

export function FilterChip({
  label,
  isActive,
  onPress,
  className,
  textStyle,
}: FilterChipProps) {
  return (
    <ThemedPressable
      onPress={onPress}
      className={cn(
        "items-center rounded-2xl border px-3 py-2",
        isActive
          ? "border-info-400 bg-primary-500/15"
          : "border-outline-100 bg-background-0/80",
        className,
      )}
    >
      <ThemedText
        type="label"
        className={cn(isActive ? undefined : "text-typography-500", textStyle)}
      >
        {label}
      </ThemedText>
    </ThemedPressable>
  );
}
