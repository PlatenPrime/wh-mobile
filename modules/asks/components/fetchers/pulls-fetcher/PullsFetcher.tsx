import { EmptyView } from "@/components/empty-view/EmptyView";
import { ErrorView } from "@/components/error-view/ErrorView";
import { useAsksPullsQuery } from "@/modules/asks/api/hooks/queries/useAsksPullsQuery";
import { PullsContainer } from "@/modules/asks/components/containers/pulls-container/PullsContainer";
import { PullsContainerSkeleton } from "@/modules/asks/components/containers/pulls-container/PullsContainerSkeleton";

export function PullsFetcher() {
  const pullsQuery = useAsksPullsQuery();

  if (pullsQuery.isLoading) {
    return <PullsContainerSkeleton />;
  }

  if (pullsQuery.error) {
    return (
      <ErrorView
        error={pullsQuery.error}
        onRetry={() => void pullsQuery.refetch()}
      />
    );
  }

  if (!pullsQuery.data) {
    return (
      <EmptyView
        title="Немає даних"
        message="Немає даних для відображення"
        onRetry={() => void pullsQuery.refetch()}
      />
    );
  }

  return (
    <PullsContainer
      data={pullsQuery.data.data}
      isFetching={pullsQuery.isFetching}
      refreshing={pullsQuery.isRefetching}
      onRefresh={() => void pullsQuery.refetch()}
    />
  );
}
