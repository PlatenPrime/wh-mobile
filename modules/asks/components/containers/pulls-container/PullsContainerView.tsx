import { EmptyView } from "@/components/empty-view/EmptyView";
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
  FlatList,
  RefreshControl,
  type ListRenderItemInfo,
} from "react-native";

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
  const positions = useMemo(
    () => data.positionsBySector.flatMap((group) => group.positions),
    [data.positionsBySector],
  );

  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<IPositionForPullsPage>) => (
      <ThemedBox className={LIST_ITEM_WRAPPER_CLASS}>
        <PullsPositionCard position={item} />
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
        <ThemedText type="sectionTitle" className="w-full text-center">
          Позиції для зняття
        </ThemedText>
        {isFetching ? <ActivityIndicator size="small" /> : null}
      </ThemedHStack>
    ),
    [isFetching],
  );

  const listEmpty = useMemo(
    () => (
      <EmptyView
        compact
        title="Немає позицій"
        message="Немає позицій для зняття"
      />
    ),
    [],
  );

  return (
    <FlatList
      className="flex-1"
      data={positions}
      keyExtractor={keyExtractor}
      renderItem={renderItem}
      ListHeaderComponent={listHeader}
      ListEmptyComponent={listEmpty}
      contentContainerClassName={LIST_CONTENT_CLASS}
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
