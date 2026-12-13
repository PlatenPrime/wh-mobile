import { EmptyView } from "@/components/empty-view/EmptyView";
import { ErrorView } from "@/components/error-view/ErrorView";
import { useArtsByZoneQuery } from "@/modules/arts/api/hooks/queries/useArtsByZoneQuery";
import type { ArtDto } from "@/modules/arts/api/types/dto";
import type { ComponentType } from "react";

interface ArtsByZoneFetcherProps {
  zone?: string;
  ContainerComponent: ComponentType<{ data: ArtDto[]; total: number }>;
  SkeletonComponent: ComponentType;
}

export function ArtsByZoneFetcher({
  zone,
  ContainerComponent,
  SkeletonComponent,
}: ArtsByZoneFetcherProps) {
  const artsQuery = useArtsByZoneQuery(zone);

  if (artsQuery.isLoading) {
    return <SkeletonComponent />;
  }

  if (artsQuery.error) {
    return (
      <ErrorView
        error={artsQuery.error}
        onRetry={() => void artsQuery.refetch()}
        compact
      />
    );
  }

  if (
    !artsQuery.data ||
    !artsQuery.data.data ||
    artsQuery.data.data.length === 0
  ) {
    return (
      <EmptyView
        title="Немає артикулів"
        message="Ця зона не має артикулів"
        compact
      />
    );
  }

  return (
    <ContainerComponent
      data={artsQuery.data.data}
      total={artsQuery.data.total}
    />
  );
}
