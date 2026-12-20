import { ThemedText } from "@/components/themed";
import { cn } from "@/lib/utils";
import { View } from "react-native";

export type StatusBadgeTone =
  "info" | "success" | "warning" | "error" | "neutral";

const TONE_CLASS: Record<StatusBadgeTone, string> = {
  info: "border-info-400/60 bg-info-500/15",
  success: "border-success-400/60 bg-success-500/15",
  warning: "border-warning-400/60 bg-warning-500/15",
  error: "border-error-400/60 bg-error-500/15",
  neutral: "border-outline-200 bg-background-100/80",
};

const TONE_TEXT: Record<StatusBadgeTone, string> = {
  info: "text-info-700",
  success: "text-success-700",
  warning: "text-warning-700",
  error: "text-error-700",
  neutral: "text-typography-700",
};

interface StatusBadgeProps {
  label: string;
  tone?: StatusBadgeTone;
  className?: string;
}

export function StatusBadge({
  label,
  tone = "neutral",
  className,
}: StatusBadgeProps) {
  return (
    <View
      className={cn(
        "rounded-2xl border px-2 py-1",
        TONE_CLASS[tone],
        className,
      )}
    >
      <ThemedText type="label" className={TONE_TEXT[tone]}>
        {label}
      </ThemedText>
    </View>
  );
}
