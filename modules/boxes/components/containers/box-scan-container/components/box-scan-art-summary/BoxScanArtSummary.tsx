import { SharikImage } from "@/components/shared/sharik-image";
import { ThemedBox, ThemedHStack, ThemedText } from "@/components/themed";
import type { ArtDto } from "@/modules/arts/api/types/dto";
import { ArtBar } from "@/modules/arts/components/elements/art-bar/ArtBar";
import { ArtZone } from "@/modules/arts/components/elements/art-zone/ArtZone";

interface BoxScanArtSummaryProps {
  artData: ArtDto;
}

export function BoxScanArtSummary({ artData }: BoxScanArtSummaryProps) {
  return (
    <ThemedBox className="rounded-2xl border border-outline-50 bg-background-50 p-3">
      <ThemedHStack className="items-center gap-3">
        <SharikImage
          artikul={artData.artikul}
          size="prev"
          style={{ width: 52, height: 52, borderRadius: 8 }}
        />
        <ThemedBox className="flex-1">
          <ThemedText type="bodyStrong">{artData.artikul}</ThemedText>
          <ThemedText type="body" numberOfLines={2}>
            {artData.nameukr ?? artData.artikul}
          </ThemedText>
        </ThemedBox>
      </ThemedHStack>
      <ArtZone artData={artData} />
      <ArtBar bar={artData.bar} />
    </ThemedBox>
  );
}
