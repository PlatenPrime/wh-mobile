import { EmptyView } from "@/components/empty-view/EmptyView";
import { ErrorView } from "@/components/error-view/ErrorView";
import { useLatestDefsQuery } from "@/modules/defs/api/hooks/queries/useLatestDefsQuery";
import { DefsContainer } from "@/modules/defs/components/containers/defs-container/DefsContainer";
import { DefsContainerSkeleton } from "@/modules/defs/components/containers/defs-container/DefsContainerSkeleton";
import { useLatestDefsSnapshot } from "@/modules/defs/hooks/use-latest-defs-snapshot";
import { useEffect } from "react";
import { ScrollView } from "react-native";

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
        <ErrorView
          error={defsQuery.error}
          onRetry={() => void defsQuery.refetch()}
        />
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
