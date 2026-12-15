import { EmptyView } from "@/components/empty-view/EmptyView";
import { ErrorView } from "@/components/error-view/ErrorView";
import { useAsksByArtikulQuery } from "@/modules/asks/api/hooks/queries/useAsksByArtikulQuery";
import { useAsksByDateQuery } from "@/modules/asks/api/hooks/queries/useAsksByDateQuery";
import type { AskStatus } from "@/modules/asks/api/types/dto";
import { AsksContainer } from "@/modules/asks/components/containers/asks-container/AsksContainer";
import { AsksContainerSkeleton } from "@/modules/asks/components/containers/asks-container/AsksContainerSkeleton";
import { formatDateForAPI } from "@/modules/asks/utils/format-date";
import { formatArtikulInput, isCompleteArtikul } from "@/utils/artikul-input";
import { useState } from "react";

export type AskStatusFilter = "all" | AskStatus;

interface AsksFetcherProps {
  initialDate?: Date;
}

export function AsksFetcher({ initialDate = new Date() }: AsksFetcherProps) {
  const [selectedDate, setSelectedDate] = useState<Date>(initialDate);
  const [statusFilter, setStatusFilter] = useState<AskStatusFilter>("all");
  const [artikulFilter, setArtikulFilter] = useState("");

  const dateString = formatDateForAPI(selectedDate);
  const useByArtikul = isCompleteArtikul(artikulFilter);
  const formattedArtikul = useByArtikul
    ? formatArtikulInput(artikulFilter)
    : "";

  const byDateQuery = useAsksByDateQuery({
    date: dateString,
    enabled: !useByArtikul,
  });
  const byArtikulQuery = useAsksByArtikulQuery({
    artikul: formattedArtikul,
    enabled: useByArtikul,
  });

  const asksQuery = useByArtikul ? byArtikulQuery : byDateQuery;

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
      mode={useByArtikul ? "by-artikul" : "by-date"}
      isFetching={asksQuery.isFetching}
      selectedDate={selectedDate}
      setSelectedDate={setSelectedDate}
      statusFilter={statusFilter}
      onStatusFilterChange={setStatusFilter}
      artikulFilter={artikulFilter}
      onArtikulFilterChange={setArtikulFilter}
      refreshing={asksQuery.isRefetching}
      onRefresh={() => void asksQuery.refetch()}
    />
  );
}
