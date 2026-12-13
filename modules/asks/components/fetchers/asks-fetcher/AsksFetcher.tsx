import { useState } from "react";
import { useAsksByDateQuery } from "@/modules/asks/api/hooks/queries/useAsksByDateQuery";
import { AsksContainer } from "@/modules/asks/components/containers/asks-container/AsksContainer";
import { AsksContainerSkeleton } from "@/modules/asks/components/containers/asks-container/AsksContainerSkeleton";
import { ErrorView } from "@/components/error-view/ErrorView";
import { EmptyView } from "@/components/empty-view/EmptyView";
import { formatDateForAPI } from "@/modules/asks/utils/format-date";

interface AsksFetcherProps {
  initialDate?: Date;
}

export function AsksFetcher({ initialDate = new Date() }: AsksFetcherProps) {
  const [selectedDate, setSelectedDate] = useState<Date>(initialDate);

  const dateString = formatDateForAPI(selectedDate);

  const asksQuery = useAsksByDateQuery({
    date: dateString,
  });

  if (asksQuery.isLoading) {
    return <AsksContainerSkeleton />;
  }

  if (asksQuery.error) {
    return (
      <ErrorView
        error={asksQuery.error}
        onRetry={() => void asksQuery.refetch()}
      />
    );
  }

  if (!asksQuery.data) {
    return (
      <EmptyView
        title="Немає даних"
        message="Немає даних для відображення"
        onRetry={() => void asksQuery.refetch()}
      />
    );
  }

  return (
    <AsksContainer
      data={asksQuery.data}
      isFetching={asksQuery.isFetching}
      selectedDate={selectedDate}
      setSelectedDate={setSelectedDate}
      refreshing={asksQuery.isRefetching}
      onRefresh={() => void asksQuery.refetch()}
    />
  );
}
