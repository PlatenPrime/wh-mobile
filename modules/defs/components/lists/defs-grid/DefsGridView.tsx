import { ThemedFlatList, ThemedBox } from "@/components/themed";
import {
  LIST_CONTENT_CLASS,
  LIST_ITEM_WRAPPER_CLASS,
} from "@/constants/list-layout";
import type { Def, DeficitItem } from "@/modules/defs/api/types/dto";
import { DefCard } from "@/modules/defs/components/cards/def-card/DefCard";
import type { DeficitFilter } from "@/modules/defs/components/elements/defs-stats/DefsStatsView";
import { getDeficitStatus } from "@/modules/defs/logic/get-deficit-status";
import { useCallback, useMemo, type ReactNode } from "react";
import { RefreshControl } from "react-native";
import { DefsGridEmpty } from "./DefsGridEmpty";

interface DefListRow {
  artikul: string;
  defItem: DeficitItem;
}

interface DefsGridViewProps {
  defsData: Def;
  filter: DeficitFilter;
  listHeader?: ReactNode;
  refreshing?: boolean;
  onRefresh?: () => void;
}

export function DefsGridView({
  defsData,
  filter,
  listHeader,
  refreshing = false,
  onRefresh,
}: DefsGridViewProps) {
  const data = useMemo<DefListRow[]>(
    () =>
      Object.entries(defsData.result)
        .filter(([, defItem]) => {
          if (filter === "all") return true;
          return getDeficitStatus(defItem) === filter;
        })
        .map(([artikul, defItem]) => ({ artikul, defItem })),
    [defsData.result, filter],
  );

  const renderItem = useCallback(
    ({ item }: { item: DefListRow }) => (
      <ThemedBox className={LIST_ITEM_WRAPPER_CLASS}>
        <DefCard artikul={item.artikul} defItem={item.defItem} />
      </ThemedBox>
    ),
    [],
  );

  const keyExtractor = useCallback((item: DefListRow) => item.artikul, []);

  const header = useMemo(
    () =>
      listHeader ? (
        <ThemedBox className="mb-2">{listHeader}</ThemedBox>
      ) : undefined,
    [listHeader],
  );

  return (
    <ThemedFlatList
      className="flex-1"
      data={data}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      ListHeaderComponent={header}
      ListEmptyComponent={<DefsGridEmpty />}
      contentContainerClassName={LIST_CONTENT_CLASS}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      windowSize={7}
      initialNumToRender={12}
      maxToRenderPerBatch={8}
      refreshControl={
        onRefresh ? (
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        ) : undefined
      }
    />
  );
}
