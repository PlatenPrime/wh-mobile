import { EmptyView } from "@/components/empty-view/EmptyView";
import { ErrorView } from "@/components/error-view/ErrorView";
import { useBlockQuery } from "@/modules/blocks/api/hooks/queries/useBlockQuery";
import { useSegmentsByBlockQuery } from "@/modules/blocks/api/hooks/queries/useSegmentsByBlockQuery";
import { BlockContainer } from "@/modules/blocks/components/containers/block-container";
import { BlockContainerSkeleton } from "@/modules/blocks/components/containers/block-container";

interface BlockFetcherProps {
  blockId: string;
}

export function BlockFetcher({ blockId }: BlockFetcherProps) {
  const {
    data: blockData,
    isLoading: isBlockLoading,
    error: blockError,
    refetch: refetchBlock,
    isRefetching: isBlockRefetching,
  } = useBlockQuery({ id: blockId });

  const {
    data: segmentsData,
    isLoading: isSegmentsLoading,
    refetch: refetchSegments,
    isRefetching: isSegmentsRefetching,
  } = useSegmentsByBlockQuery({ blockId, enabled: !!blockData?.data });

  if (isBlockLoading) {
    return <BlockContainerSkeleton />;
  }

  if (blockError) {
    return <ErrorView error={blockError} onRetry={() => void refetchBlock()} />;
  }

  if (!blockData?.exists || !blockData?.data) {
    return (
      <EmptyView
        title="Блок не знайдено"
        message="Блок з вказаним ID не існує"
        onRetry={() => void refetchBlock()}
      />
    );
  }

  const segments =
    segmentsData?.exists && segmentsData?.data ? segmentsData.data : undefined;
  const refreshing = isBlockRefetching || isSegmentsRefetching;

  const handleRefresh = () => {
    void refetchBlock();
    void refetchSegments();
  };

  return (
    <BlockContainer
      block={blockData.data}
      segments={segments}
      isLoadingSegments={isSegmentsLoading}
      refreshing={refreshing}
      onRefresh={handleRefresh}
    />
  );
}
