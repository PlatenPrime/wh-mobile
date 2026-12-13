import { ErrorView } from "@/components/error-view/ErrorView";
import { EmptyView } from "@/components/empty-view/EmptyView";
import { useOneArtQuery } from "@/modules/arts/api/hooks/queries/useOneArtQuery";
import type { ArtDto } from "@/modules/arts/api/types/dto";
import type { ComponentType } from "react";
import { ArtContainer } from "@/modules/arts/components/containers/art-container/ArtContainer";
import { ArtContainerSkeleton } from "@/modules/arts/components/containers/art-container/ArtContainerSkeleton";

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
  const {
    data: artResponse,
    isLoading,
    error,
    refetch,
    isRefetching,
  } = useOneArtQuery(artikul);

  if (isLoading) return <SkeletonComponent />;

  if (error) {
    return <ErrorView error={error} onRetry={() => void refetch()} />;
  }

  if (!artResponse || !artResponse.exists) {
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
      artData={artResponse.data!}
      refreshing={isRefetching}
      onRefresh={() => void refetch()}
    />
  );
}
