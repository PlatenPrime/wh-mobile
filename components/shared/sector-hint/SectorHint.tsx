import { MetaRow } from "@/components/shared/meta-row";
import { ThemedBox } from "@/components/themed";

interface SectorHintProps {
  sector: number | string;
  className?: string;
}

export function SectorHint({ sector, className }: SectorHintProps) {
  return (
    <ThemedBox className={className ?? "gap-0.5"}>
      <MetaRow label="Сектор" value={sector} />
    </ThemedBox>
  );
}
