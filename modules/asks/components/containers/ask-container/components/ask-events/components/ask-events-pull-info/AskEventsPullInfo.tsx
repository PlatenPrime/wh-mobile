import { ThemedText } from "@/components/themed/themed-text";

interface AskEventsPullInfoProps {
  totalQuant: number;
  totalBoxes?: number;
}

export function AskEventsPullInfo({
  totalQuant,
  totalBoxes,
}: AskEventsPullInfoProps) {
  return (
    <ThemedText type="defaultSemiBold" className="text-center text-base">
      Знято: {totalQuant} шт. / {totalBoxes} кор.
    </ThemedText>
  );
}
