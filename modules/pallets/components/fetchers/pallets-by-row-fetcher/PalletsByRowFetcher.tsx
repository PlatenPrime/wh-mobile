import { ErrorView } from "@/components/error-view/ErrorView";
import { usePalletsByRowQuery } from "@/modules/pallets/api/hooks/queries/usePalletsByRowQuery";
import { PalletsByRowContainer } from "@/modules/pallets/components/containers/pallets-by-row-container/PalletsByRowContainer";
import { PalletsByRowContainerSkeleton } from "@/modules/pallets/components/containers/pallets-by-row-container/PalletsByRowContainerSkeleton";

interface PalletsByRowFetcherProps {
  rowId: string;
}

export function PalletsByRowFetcher({ rowId }: PalletsByRowFetcherProps) {
  const { data, isLoading, error, refetch, isRefetching } =
    usePalletsByRowQuery(rowId);

  if (isLoading) {
    return <PalletsByRowContainerSkeleton />;
  }

  if (error) {
    return <ErrorView error={error} onRetry={() => void refetch()} />;
  }

  return (
    <PalletsByRowContainer
      pallets={data}
      rowId={rowId}
      isLoading={isLoading}
      refreshing={isRefetching}
      onRefresh={() => void refetch()}
    />
  );
}
