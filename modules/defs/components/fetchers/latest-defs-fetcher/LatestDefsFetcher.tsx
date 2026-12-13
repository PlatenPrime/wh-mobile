import { EmptyView } from "@/components/empty-view/EmptyView";
import { ErrorView } from "@/components/error-view/ErrorView";
import { useLatestDefsQuery } from "@/modules/defs/api/hooks/queries/useLatestDefsQuery";
import { DefsContainer } from "@/modules/defs/components/containers/defs-container/DefsContainer";
import { DefsContainerSkeleton } from "@/modules/defs/components/containers/defs-container/DefsContainerSkeleton";

export function LatestDefsFetcher() {
  const defsQuery = useLatestDefsQuery();

  if (defsQuery.isLoading) {
    return <DefsContainerSkeleton />;
  }

  if (defsQuery.error) {
    return (
      <ErrorView
        error={defsQuery.error}
        onRetry={() => void defsQuery.refetch()}
      />
    );
  }

  if (!defsQuery.data || !defsQuery.data.exists || !defsQuery.data.data) {
    return (
      <EmptyView
        title="Немає дефіцитів"
        message={
          defsQuery.data?.message ??
          "Немає результату розрахунку. Спробуйте ще раз."
        }
        onRetry={() => void defsQuery.refetch()}
      />
    );
  }

  return <DefsContainer defsData={defsQuery.data.data} />;
}
