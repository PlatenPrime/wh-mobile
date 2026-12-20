import { ThemedHStack, ThemedIcon, ThemedText } from "@/components/themed";
import type { IconFamily } from "@/components/types";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface MetaRowIcon {
  family: IconFamily;
  name: string;
  color?: string;
  size?: number;
}

interface MetaRowProps {
  label?: string;
  value: ReactNode;
  icon?: MetaRowIcon;
  valueClassName?: string;
  className?: string;
}

/**
 * Metric row: icon + value when an icon is present,
 * otherwise caption `label` (12) next to `bodyStrong` (14).
 */
export function MetaRow({
  label,
  value,
  icon,
  valueClassName,
  className,
}: MetaRowProps) {
  const showLabel = Boolean(label) && !icon;
  const accessibilityLabel =
    label && (typeof value === "string" || typeof value === "number")
      ? `${label}: ${value}`
      : undefined;

  return (
    <ThemedHStack
      className={cn("items-center gap-2", className)}
      accessibilityLabel={accessibilityLabel}
    >
      {icon ? (
        <ThemedIcon
          family={icon.family}
          name={icon.name}
          size={icon.size ?? 16}
          color={icon.color}
        />
      ) : null}
      {showLabel ? <ThemedText type="label">{label}</ThemedText> : null}
      {typeof value === "string" || typeof value === "number" ? (
        <ThemedText
          type="bodyStrong"
          className={cn("min-w-0", valueClassName)}
          numberOfLines={1}
        >
          {value}
        </ThemedText>
      ) : (
        value
      )}
    </ThemedHStack>
  );
}
