import { SectorHint } from "@/components/shared/sector-hint/SectorHint";
import { ThemedText } from "@/components/themed/themed-text";
import { ThemedVStack, ThemedHStack, ThemedBox } from "@/components/themed";
import type { GetAsksPullsResponse } from "@/modules/asks/api/types/dto";
import { PullsPositionCard } from "@/modules/asks/components/cards/pulls-position-card/PullsPositionCard";
import { ScrollView, RefreshControl, ActivityIndicator } from "react-native";

interface PullsContainerViewProps {
  data: GetAsksPullsResponse;
  isFetching: boolean;
  refreshing?: boolean;
  onRefresh?: () => void;
}

export function PullsContainerView({
  data,
  isFetching,
  refreshing = false,
  onRefresh,
}: PullsContainerViewProps) {
  const sectorGroups = data.positionsBySector;
  const hasPositions = sectorGroups.some((group) => group.positions.length > 0);

  return (
    <ScrollView
      className="flex-1"
      contentContainerClassName="gap-4 p-4"
      refreshControl={
        onRefresh ? (
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        ) : undefined
      }
    >
      <ThemedVStack className="gap-2">
        <ThemedHStack className="items-center gap-2">
          <ThemedText
            type="defaultSemiBold"
            className="w-full text-center text-lg"
          >
            Позиції для зняття
          </ThemedText>
          {isFetching && <ActivityIndicator size="small" />}
        </ThemedHStack>
      </ThemedVStack>

      {!hasPositions ? (
        <ThemedText type="default" className="py-8 text-center opacity-70">
          Немає позицій для зняття
        </ThemedText>
      ) : (
        <ThemedVStack
          className="gap-6"
          style={{ opacity: isFetching ? 0.6 : 1 }}
        >
          {sectorGroups.map((sectorGroup) =>
            sectorGroup.positions.length === 0 ? null : (
              <ThemedVStack key={sectorGroup.sector} className="gap-3">
                <ThemedBox className="gap-1 border-b border-outline-50 pb-2">
                  <SectorHint sector={sectorGroup.sector} />
                </ThemedBox>
                {sectorGroup.positions.map((position) => (
                  <PullsPositionCard
                    key={`${position._id}-${position.askId}`}
                    position={position}
                  />
                ))}
              </ThemedVStack>
            ),
          )}
        </ThemedVStack>
      )}
    </ScrollView>
  );
}
