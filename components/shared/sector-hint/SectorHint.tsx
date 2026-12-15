import { ThemedBox, ThemedHStack, ThemedText } from "@/components/themed";

interface SectorHintProps {
  sector: number | string;
  /** Show only the formula line without the «Сектор: N» row. */
  formulaOnly?: boolean;
  className?: string;
}

/**
 * Sector layout: blockOrder * 1000 + segOrder (see domain-model.md).
 */
export function SectorHint({
  sector,
  formulaOnly = false,
  className,
}: SectorHintProps) {
  return (
    <ThemedBox className={className ?? "gap-0.5"}>
      {!formulaOnly ? (
        <ThemedHStack className="items-center justify-start gap-2">
          <ThemedText type="default" className="text-sm">
            Сектор:
          </ThemedText>
          <ThemedText type="defaultSemiBold" className="text-sm">
            {sector}
          </ThemedText>
        </ThemedHStack>
      ) : null}
      <ThemedText type="default" className="text-xs opacity-60">
        blockOrder × 1000 + segOrder
      </ThemedText>
    </ThemedBox>
  );
}
