import {
  ThemedBox,
  ThemedCard,
  ThemedHStack,
  ThemedPressable,
  ThemedText,
  ThemedVStack,
} from "@/components/themed";
import { SectorHint } from "@/components/shared/sector-hint/SectorHint";
import { LIST_CARD_PADDING_CLASS } from "@/constants/list-layout";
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
      <ThemedCard variant="outlined" className={LIST_CARD_PADDING_CLASS}>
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
                  Штрихкод зони:
                </ThemedText>
                <ThemedText type="default" className="text-sm">
                  {bar}
                </ThemedText>
              </ThemedHStack>
              <SectorHint sector={sector} />
            </ThemedBox>
          </ThemedBox>
        </ThemedPressable>
      </ThemedCard>
    </ThemedVStack>
  );
}
