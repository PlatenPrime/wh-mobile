import { EmptyView } from "@/components/empty-view/EmptyView";
import { ThemedButton } from "@/components/themed/themed-button";
import { ThemedText } from "@/components/themed/themed-text";
import { useLatestDefsQuery } from "@/modules/defs/api/hooks/queries/useLatestDefsQuery";
import { DefsContainer } from "@/modules/defs/components/containers/defs-container/DefsContainer";
import { DefsContainerSkeleton } from "@/modules/defs/components/containers/defs-container/DefsContainerSkeleton";
import { useLatestDefsSnapshot } from "@/modules/defs/hooks/use-latest-defs-snapshot";
import { useEffect } from "react";
import { ScrollView, View } from "react-native";

export function DefsContent() {
  const defsQuery = useLatestDefsQuery();
  const { snapshot, isReady, saveSnapshot } = useLatestDefsSnapshot();

  useEffect(() => {
    if (defsQuery.data) {
      void saveSnapshot(defsQuery.data);
    }
  }, [defsQuery.data, saveSnapshot]);

  const liveData = defsQuery.data ?? null;
  const displayData = liveData ?? snapshot;
  const isStaleSnapshot = !liveData && !!snapshot;

  if (!isReady && defsQuery.isLoading) {
    return (
      <ScrollView className="flex-1" contentContainerClassName="gap-2 p-2">
        <DefsContainerSkeleton />
      </ScrollView>
    );
  }

  if (!displayData) {
    if (defsQuery.isLoading) {
      return (
        <ScrollView className="flex-1" contentContainerClassName="gap-2 p-2">
          <DefsContainerSkeleton />
        </ScrollView>
      );
    }

    if (defsQuery.error) {
      return (
        <View className="flex-1 items-center justify-center gap-2 p-4">
          <ThemedText type="default" className="text-center">
            Помилка завантаження дефіцитів
          </ThemedText>
          <ThemedText type="default" className="text-center opacity-70">
            {defsQuery.error instanceof Error
              ? defsQuery.error.message
              : "Спробуйте оновити екран"}
          </ThemedText>
          <ThemedButton
            variant="default"
            onPress={() => void defsQuery.refetch()}
            className="mt-2 px-4"
          >
            <ThemedText type="default" className="text-typography-0">
              Повторити
            </ThemedText>
          </ThemedButton>
        </View>
      );
    }

    return (
      <EmptyView
        title="Немає дефіцитів"
        message="Немає результату розрахунку. Спробуйте ще раз."
        onRetry={() => void defsQuery.refetch()}
      />
    );
  }

  return (
    <DefsContainer
      defsData={displayData}
      isStaleSnapshot={isStaleSnapshot}
      isRefreshing={defsQuery.isRefetching || defsQuery.isLoading}
      onRefresh={() => void defsQuery.refetch()}
    />
  );
}
