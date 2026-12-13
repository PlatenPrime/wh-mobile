import { ErrorView } from "@/components/error-view/ErrorView";
import { useAskPullQuery } from "@/modules/asks/api/hooks/queries/useAskPullQuery";
import type { GetAskPullResponse } from "@/modules/asks/api/types/dto";
import type { ComponentType } from "react";

interface AskPullPositionsFetcherProps {
  askId: string;
  ContainerComponent: ComponentType<{
    data: GetAskPullResponse;
    askId: string;
    isFetching: boolean;
  }>;
  SkeletonComponent: ComponentType;
}

export function AskPullPositionsFetcher({
  askId,
  ContainerComponent,
  SkeletonComponent,
}: AskPullPositionsFetcherProps) {
  const askPullQuery = useAskPullQuery({ id: askId });

  if (askPullQuery.isLoading) {
    return <SkeletonComponent />;
  }

  if (askPullQuery.error) {
    return (
      <ErrorView
        error={askPullQuery.error}
        onRetry={() => void askPullQuery.refetch()}
        compact
      />
    );
  }

  if (!askPullQuery.data || !askPullQuery.data.data) {
    return null;
  }

  return (
    <ContainerComponent
      data={askPullQuery.data.data}
      askId={askId}
      isFetching={askPullQuery.isFetching}
    />
  );
}
