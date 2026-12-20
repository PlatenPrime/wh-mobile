import { ErrorView } from "@/components/error-view/ErrorView";
import { useAllBoxesQuery } from "@/modules/boxes/api/hooks/queries/useAllBoxesQuery";
import { BoxScanContainer } from "@/modules/boxes/components/containers/box-scan-container/BoxScanContainer";
import type { IPallet } from "@/modules/pallets/api/types";

interface BoxScanFetcherProps {
  pallet: IPallet;
}

export function BoxScanFetcher({ pallet }: BoxScanFetcherProps) {
  const boxesQuery = useAllBoxesQuery();

  if (boxesQuery.error && !boxesQuery.data) {
    return (
      <ErrorView
        error={boxesQuery.error}
        onRetry={() => {
          void boxesQuery.refetch();
        }}
      />
    );
  }

  return (
    <BoxScanContainer
      pallet={pallet}
      boxes={boxesQuery.data ?? []}
      isBoxesLoading={boxesQuery.isPending && !boxesQuery.data}
    />
  );
}
