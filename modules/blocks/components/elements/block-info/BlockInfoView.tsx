import { GlassCard } from "@/components/shared/glass-card";
import { MetaRow } from "@/components/shared/meta-row";
import { ThemedBox, ThemedText, ThemedVStack } from "@/components/themed";

interface BlockInfoViewProps {
  title: string;
  order: number;
  segmentsCount: number;
}

export function BlockInfoView({
  title,
  order,
  segmentsCount,
}: BlockInfoViewProps) {
  return (
    <GlassCard className="p-4">
      <ThemedVStack className="gap-2">
        <ThemedText type="sectionTitle" className="text-center">
          {title}
        </ThemedText>
        <ThemedBox className="gap-1">
          <MetaRow label="Порядок" value={order} />
          <MetaRow label="Сегментів" value={segmentsCount} />
        </ThemedBox>
      </ThemedVStack>
    </GlassCard>
  );
}
