import { EmptyView } from "@/components/empty-view/EmptyView";
import { ErrorView } from "@/components/error-view/ErrorView";
import { useZoneByIdQuery } from "@/modules/zones/api/hooks/queries/useZoneByIdQuery";
import type { ZoneDto } from "@/modules/zones/api/types/dto";
import type { ComponentType } from "react";

interface ZoneFetcherProps {
  id: string;
  ContainerComponent: ComponentType<{
    zone: ZoneDto;
    refreshing?: boolean;
    onRefresh?: () => void;
  }>;
  SkeletonComponent: ComponentType;
}

export function ZoneFetcher({
  id,
  ContainerComponent,
  SkeletonComponent,
}: ZoneFetcherProps) {
  const zoneQuery = useZoneByIdQuery(id);
  const zoneResponse = zoneQuery.data;

  if (zoneQuery.isLoading) {
    return <SkeletonComponent />;
  }

  if (zoneQuery.error) {
    return (
      <ErrorView
        error={zoneQuery.error}
        onRetry={() => void zoneQuery.refetch()}
      />
    );
  }

  if (!zoneResponse || !zoneResponse.data) {
    return (
      <EmptyView
        title="Зону не знайдено"
        message="Зону з таким ID не існує або була видалена"
        onRetry={() => void zoneQuery.refetch()}
      />
    );
  }

  return (
    <ContainerComponent
      zone={zoneResponse.data}
      refreshing={zoneQuery.isRefetching}
      onRefresh={() => void zoneQuery.refetch()}
    />
  );
}
