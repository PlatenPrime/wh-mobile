import { EmptyView } from "@/components/empty-view/EmptyView";
import { ErrorView } from "@/components/error-view/ErrorView";
import { useSegmentQuery } from "@/modules/blocks/api/hooks/queries/useSegmentQuery";
import { useZonesBySegmentQuery } from "@/modules/blocks/api/hooks/queries/useZonesBySegmentQuery";
import { SegmentContainer } from "@/modules/blocks/components/containers/segment-container";
import { SegmentContainerSkeleton } from "@/modules/blocks/components/containers/segment-container";

interface SegmentFetcherProps {
  segId: string;
}

export function SegmentFetcher({ segId }: SegmentFetcherProps) {
  const {
    data: segmentData,
    isLoading: isSegmentLoading,
    error: segmentError,
    refetch: refetchSegment,
    isRefetching: isSegmentRefetching,
  } = useSegmentQuery({ id: segId });

  const {
    data: zonesData,
    isLoading: isZonesLoading,
    refetch: refetchZones,
    isRefetching: isZonesRefetching,
  } = useZonesBySegmentQuery({ segId, enabled: !!segmentData?.data });

  if (isSegmentLoading) {
    return <SegmentContainerSkeleton />;
  }

  if (segmentError) {
    return (
      <ErrorView error={segmentError} onRetry={() => void refetchSegment()} />
    );
  }

  if (!segmentData?.exists || !segmentData?.data) {
    return (
      <EmptyView
        title="Сегмент не знайдено"
        message="Сегмент з вказаним ID не існує"
        onRetry={() => void refetchSegment()}
      />
    );
  }

  const zones =
    zonesData?.exists && zonesData?.data ? zonesData.data : undefined;
  const refreshing = isSegmentRefetching || isZonesRefetching;

  const handleRefresh = () => {
    void refetchSegment();
    void refetchZones();
  };

  return (
    <SegmentContainer
      segment={segmentData.data}
      zones={zones}
      isLoadingZones={isZonesLoading}
      refreshing={refreshing}
      onRefresh={handleRefresh}
    />
  );
}
