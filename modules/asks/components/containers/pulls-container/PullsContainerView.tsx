import { SectorHint } from "@/components/shared/sector-hint/SectorHint";
import { ThemedText } from "@/components/themed/themed-text";
import { ThemedHStack, ThemedBox } from "@/components/themed";
import {
  LIST_CONTENT_CLASS,
  LIST_ITEM_WRAPPER_CLASS,
} from "@/constants/list-layout";
import type {
  GetAsksPullsResponse,
  IPositionForPullsPage,
} from "@/modules/asks/api/types/dto";
import { PullsPositionCard } from "@/modules/asks/components/cards/pulls-position-card/PullsPositionCard";
import { useCallback, useMemo } from "react";
import {
  ActivityIndicator,
  RefreshControl,
  SectionList,
  type SectionListData,
  type SectionListRenderItemInfo,
} from "react-native";

interface PullsSectorSection {
  title: string;
  sector: number;
  data: IPositionForPullsPage[];
}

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
  const sections = useMemo<PullsSectorSection[]>(
    () =>
      data.positionsBySector
        .filter((group) => group.positions.length > 0)
        .map((group) => ({
          title: String(group.sector),
          sector: group.sector,
          data: group.positions,
        })),
    [data.positionsBySector],
  );

  const renderItem = useCallback(
    ({ item }: SectionListRenderItemInfo<IPositionForPullsPage>) => (
      <ThemedBox className={LIST_ITEM_WRAPPER_CLASS}>
        <PullsPositionCard position={item} />
      </ThemedBox>
    ),
    [],
  );

  const renderSectionHeader = useCallback(
    ({
      section,
    }: {
      section: SectionListData<IPositionForPullsPage, PullsSectorSection>;
    }) => (
      <ThemedBox className="mb-2 gap-1 border-b border-outline-50 pb-2">
        <SectorHint sector={section.sector} />
      </ThemedBox>
    ),
    [],
  );

  const keyExtractor = useCallback(
    (item: IPositionForPullsPage) => `${item._id}-${item.askId}`,
    [],
  );

  const listHeader = useMemo(
    () => (
      <ThemedHStack className="mb-2 items-center gap-2">
        <ThemedText
          type="defaultSemiBold"
          className="w-full text-center text-lg"
        >
          Позиції для зняття
        </ThemedText>
        {isFetching ? <ActivityIndicator size="small" /> : null}
      </ThemedHStack>
    ),
    [isFetching],
  );

  const listEmpty = useMemo(
    () => (
      <ThemedText type="default" className="py-8 text-center opacity-70">
        Немає позицій для зняття
      </ThemedText>
    ),
    [],
  );

  return (
    <SectionList
      className="flex-1"
      sections={sections}
      keyExtractor={keyExtractor}
      renderItem={renderItem}
      renderSectionHeader={renderSectionHeader}
      ListHeaderComponent={listHeader}
      ListEmptyComponent={listEmpty}
      contentContainerClassName={LIST_CONTENT_CLASS}
      stickySectionHeadersEnabled={false}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      windowSize={7}
      initialNumToRender={12}
      maxToRenderPerBatch={8}
      style={{ opacity: isFetching ? 0.6 : 1 }}
      refreshControl={
        onRefresh ? (
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        ) : undefined
      }
    />
  );
}
