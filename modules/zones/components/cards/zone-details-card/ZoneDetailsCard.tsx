import { GlassCard } from "@/components/shared/glass-card";
import { MetaRow } from "@/components/shared/meta-row";
import { SectorHint } from "@/components/shared/sector-hint/SectorHint";
import { ThemedBox } from "@/components/themed";
import type { ZoneDto } from "@/modules/zones/api/types/dto";

interface ZoneDetailsCardProps {
  zone: ZoneDto;
}

export function ZoneDetailsCard({ zone }: ZoneDetailsCardProps) {
  return (
    <GlassCard className="p-4">
      <ThemedBox className="gap-2">
        <ThemedBox className="gap-1">
          <MetaRow label="Штрихкод зони" value={zone.bar} />
          <SectorHint sector={zone.sector} />
        </ThemedBox>
      </ThemedBox>
    </GlassCard>
  );
}
