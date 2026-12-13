import { EmptyView } from "@/components/empty-view/EmptyView";
import { ErrorView } from "@/components/error-view/ErrorView";
import { usePosesByArtikulQuery } from "@/modules/poses/api/hooks/queries/usePosesByArtikulQuery";
import type { GetPosesByArtikulResponse } from "@/modules/poses/api/types";
import type { ComponentType } from "react";

interface PosesByArtikulFetcherProps {
  artikul: string;
  ContainerComponent: ComponentType<{ data: GetPosesByArtikulResponse }>;
  SkeletonComponent: ComponentType;
}

export function PosesByArtikulFetcher({
  artikul,
  ContainerComponent,
  SkeletonComponent,
}: PosesByArtikulFetcherProps) {
  const posesQuery = usePosesByArtikulQuery(artikul);

  if (posesQuery.isLoading || posesQuery.isFetching) {
    return <SkeletonComponent />;
  }

  if (posesQuery.error) {
    return (
      <ErrorView
        error={posesQuery.error}
        onRetry={() => void posesQuery.refetch()}
        compact
      />
    );
  }

  if (!posesQuery.data) {
    return <EmptyView title="Позиції не знайдено" compact />;
  }

  if (!posesQuery.data.pogrebi || !posesQuery.data.merezhi) {
    return (
      <EmptyView
        title="Некоректна структура даних"
        message="Отримано неповну відповідь сервера"
        onRetry={() => void posesQuery.refetch()}
        compact
      />
    );
  }

  return <ContainerComponent data={posesQuery.data} />;
}
