import { ThemedBox, ThemedHStack, ThemedText } from "@/components/themed";

interface SectorHintProps {
  sector: number | string;
  className?: string;
}

export function SectorHint({ sector, className }: SectorHintProps) {
  return (
    <ThemedBox className={className ?? "gap-0.5"}>
      <ThemedHStack className="items-center justify-start gap-2">
        <ThemedText type="default" className="text-sm">
          Сектор:
        </ThemedText>
        <ThemedText type="defaultSemiBold" className="text-sm">
          {sector}
        </ThemedText>
      </ThemedHStack>
    </ThemedBox>
  );
}
