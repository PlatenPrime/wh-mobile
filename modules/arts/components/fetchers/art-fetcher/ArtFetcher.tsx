import { EmptyView } from "@/components/empty-view/EmptyView";
import { ErrorView } from "@/components/error-view/ErrorView";
import { asksKeys } from "@/modules/asks/api/hooks/queryKeys";
import { artsKeys } from "@/modules/arts/api/hooks/queryKeys";
import { useOneArtQuery } from "@/modules/arts/api/hooks/queries/useOneArtQuery";
import type { ArtDto } from "@/modules/arts/api/types/dto";
import { ArtContainer } from "@/modules/arts/components/containers/art-container/ArtContainer";
import { ArtContainerSkeleton } from "@/modules/arts/components/containers/art-container/ArtContainerSkeleton";
import { posesKeys } from "@/modules/poses/api/hooks/queryKeys";
import { useQueryClient } from "@tanstack/react-query";
import { useCallback, useState, type ComponentType } from "react";

interface ArtFetcherProps {
  artikul: string;
  ContainerComponent?: ComponentType<{
    artData: ArtDto;
    refreshing?: boolean;
    onRefresh?: () => void;
  }>;
  SkeletonComponent?: ComponentType;
}

export function ArtFetcher({
  artikul,
  ContainerComponent = ArtContainer,
  SkeletonComponent = ArtContainerSkeleton,
}: ArtFetcherProps) {
  const queryClient = useQueryClient();
  const [isManualRefreshing, setIsManualRefreshing] = useState(false);

  const {
    data: artData,
    isLoading,
    error,
    refetch,
    isRefetching,
  } = useOneArtQuery(artikul);

  const handleRefresh = useCallback(async () => {
    setIsManualRefreshing(true);
    try {
      await Promise.all([
        queryClient.refetchQueries({ queryKey: artsKeys.detail(artikul) }),
        queryClient.refetchQueries({ queryKey: artsKeys.btrade(artikul) }),
        queryClient.refetchQueries({
          queryKey: posesKeys.byArtikul(artikul),
        }),
        queryClient.refetchQueries({
          queryKey: asksKeys.byArtikul(artikul),
        }),
      ]);
    } finally {
      setIsManualRefreshing(false);
    }
  }, [artikul, queryClient]);

  if (isLoading) return <SkeletonComponent />;

  if (error) {
    return <ErrorView error={error} onRetry={() => void refetch()} />;
  }

  if (!artData) {
    return (
      <EmptyView
        title="Артикул не знайдено"
        message="Артикул з таким кодом не існує або був видалений"
        onRetry={() => void refetch()}
      />
    );
  }

  return (
    <ContainerComponent
      artData={artData}
      refreshing={isManualRefreshing || isRefetching}
      onRefresh={() => {
        void handleRefresh();
      }}
    />
  );
}
