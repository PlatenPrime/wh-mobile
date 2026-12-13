import { EmptyView } from "@/components/empty-view/EmptyView";
import { ErrorView } from "@/components/error-view/ErrorView";
import { useAskQuery } from "@/modules/asks/api/hooks/queries/useAskQuery";
import type { AskDto } from "@/modules/asks/api/types/dto";
import type { ComponentType } from "react";

interface AskFetcherProps {
  id: string;
  ContainerComponent: ComponentType<{
    askData: AskDto;
    refreshing?: boolean;
    onRefresh?: () => void;
  }>;
  SkeletonComponent: ComponentType;
}

export function AskFetcher({
  id,
  ContainerComponent,
  SkeletonComponent,
}: AskFetcherProps) {
  const askQuery = useAskQuery({ id });
  const askResponse = askQuery.data;

  if (askQuery.isLoading) {
    return <SkeletonComponent />;
  }

  if (askQuery.error) {
    return (
      <ErrorView
        error={askQuery.error}
        onRetry={() => void askQuery.refetch()}
      />
    );
  }

  if (!askResponse || !askResponse.exists) {
    return (
      <EmptyView
        title="Запит не знайдено"
        message="Запит з таким ID не існує або був видалений"
        onRetry={() => void askQuery.refetch()}
      />
    );
  }

  return (
    <ContainerComponent
      askData={askResponse.data!}
      refreshing={askQuery.isRefetching}
      onRefresh={() => void askQuery.refetch()}
    />
  );
}
