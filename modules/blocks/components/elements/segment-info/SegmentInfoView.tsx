import { GlassCard } from "@/components/shared/glass-card";
import { MetaRow } from "@/components/shared/meta-row";
import { SectorHint } from "@/components/shared/sector-hint/SectorHint";
import { ThemedBox, ThemedText, ThemedVStack } from "@/components/themed";

interface SegmentInfoViewProps {
  order: number;
  sector: number;
  zonesCount: number;
  blockTitle: string;
}

export function SegmentInfoView({
  order,
  sector,
  zonesCount,
  blockTitle,
}: SegmentInfoViewProps) {
  return (
    <GlassCard className="p-4">
      <ThemedVStack className="gap-2">
        <ThemedText type="sectionTitle" className="text-center">
          Сегмент {order}
        </ThemedText>
        <ThemedBox className="gap-1">
          <MetaRow label="Блок" value={blockTitle} />
          <MetaRow label="Порядок" value={order} />
          <SectorHint sector={sector} />
          <MetaRow label="Зони" value={zonesCount} />
        </ThemedBox>
      </ThemedVStack>
    </GlassCard>
  );
}
