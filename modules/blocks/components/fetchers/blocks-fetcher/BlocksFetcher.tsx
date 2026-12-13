import { EmptyView } from "@/components/empty-view/EmptyView";
import { ErrorView } from "@/components/error-view/ErrorView";
import { useBlocksQuery } from "@/modules/blocks/api/hooks/queries/useBlocksQuery";
import { BlocksContainer } from "@/modules/blocks/components/containers/blocks-container";
import { BlocksContainerSkeleton } from "@/modules/blocks/components/containers/blocks-container";

export function BlocksFetcher() {
  const { data, isLoading, error, refetch, isRefetching } = useBlocksQuery();

  if (isLoading) {
    return <BlocksContainerSkeleton />;
  }

  if (error) {
    return <ErrorView error={error} onRetry={() => void refetch()} />;
  }

  if (!data?.exists || !data?.data) {
    return (
      <EmptyView
        title="Немає блоків"
        message="Блоки складу відсутні або ще не створені"
        onRetry={() => void refetch()}
      />
    );
  }

  return (
    <BlocksContainer
      blocks={data.data}
      isLoading={isLoading}
      refreshing={isRefetching}
      onRefresh={() => void refetch()}
    />
  );
}
