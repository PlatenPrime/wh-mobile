import { GlassCard } from "@/components/shared/glass-card";
import {
  ThemedBox,
  ThemedHStack,
  ThemedPressable,
  ThemedText,
  ThemedVStack,
} from "@/components/themed";
import { ArtsByZoneFetcher } from "@/modules/arts/components/fetchers/arts-by-zone-fetcher/ArtsByZoneFetcher";
import {
  ArtsByZoneContainer,
  ArtsByZoneContainerSkeleton,
} from "@/modules/zones/components/containers/arts-by-zone-container";
import { useRouter } from "expo-router";

export interface ZoneSegmentNavContext {
  blockId: string;
  blockTitle: string;
  segId: string;
  segmentLabel: string;
}

interface ZoneBySegmentCardViewProps {
  zoneId: string;
  zoneTitle: string;
  bar: number;
  sector: number;
  navContext?: ZoneSegmentNavContext;
  onPress?: () => void;
}

export function ZoneBySegmentCardView({
  zoneId,
  zoneTitle,
  bar,
  sector,
  navContext,
  onPress,
}: ZoneBySegmentCardViewProps) {
  const router = useRouter();

  const handlePress = () => {
    if (onPress) {
      onPress();
      return;
    }

    router.push({
      pathname: "/(tabs)/warehouse/zones/[id]",
      params: {
        id: zoneId,
        ...(navContext
          ? {
              blockId: navContext.blockId,
              blockTitle: navContext.blockTitle,
              segId: navContext.segId,
              segmentLabel: navContext.segmentLabel,
            }
          : {}),
      },
    });
  };

  return (
    <ThemedVStack className="gap-2">
      <GlassCard className="p-4">
        <ThemedPressable onPress={handlePress}>
          <ThemedBox className="gap-2">
            <ThemedHStack className="items-center justify-between">
              <ThemedText type="title" className="flex-1 text-center text-lg">
                Зона {zoneTitle}
              </ThemedText>
            </ThemedHStack>
            <ThemedBox className="gap-1">
              <ThemedHStack className="items-center justify-start gap-2">
                <ThemedText type="default" className="text-sm">
                  Штрих-код:
                </ThemedText>
                <ThemedText type="default" className="text-sm">
                  {bar}
                </ThemedText>
              </ThemedHStack>
              <ThemedHStack className="items-center justify-start gap-2">
                <ThemedText type="default" className="text-sm">
                  Сектор:
                </ThemedText>
                <ThemedText type="default" className="text-sm">
                  {sector}
                </ThemedText>
              </ThemedHStack>
            </ThemedBox>
          </ThemedBox>
        </ThemedPressable>
      </GlassCard>
      {zoneTitle && (
        <ThemedBox className="pl-2">
          <ArtsByZoneFetcher
            zone={zoneTitle.trim()}
            ContainerComponent={ArtsByZoneContainer}
            SkeletonComponent={ArtsByZoneContainerSkeleton}
          />
        </ThemedBox>
      )}
    </ThemedVStack>
  );
}
