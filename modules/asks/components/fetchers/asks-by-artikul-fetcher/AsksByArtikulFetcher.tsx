import { EmptyView } from "@/components/empty-view/EmptyView";
import { ErrorView } from "@/components/error-view/ErrorView";
import { GlassCard } from "@/components/shared/glass-card";
import { ThemedText } from "@/components/themed/themed-text";
import { useAsksByArtikulQuery } from "@/modules/asks/api/hooks/queries/useAsksByArtikulQuery";
import type { GetAsksByArtikulResponse } from "@/modules/asks/api/types/dto";
import type { ComponentType } from "react";

interface AsksByArtikulFetcherProps {
  artikul: string;
  ContainerComponent: ComponentType<{ data: GetAsksByArtikulResponse }>;
  SkeletonComponent: ComponentType;
}

export function AsksByArtikulFetcher({
  artikul,
  ContainerComponent,
  SkeletonComponent,
}: AsksByArtikulFetcherProps) {
  const asksQuery = useAsksByArtikulQuery({
    artikul,
  });

  if (asksQuery.isLoading || asksQuery.isFetching) {
    return <SkeletonComponent />;
  }

  if (asksQuery.error) {
    return (
      <ErrorView
        error={asksQuery.error}
        onRetry={() => void asksQuery.refetch()}
        compact
      />
    );
  }

  if (!asksQuery.data) {
    return (
      <EmptyView
        title="Немає даних"
        message="Немає даних для відображення"
        onRetry={() => void asksQuery.refetch()}
        compact
      />
    );
  }

  if (asksQuery.data.data.length === 0) {
    return (
      <GlassCard className="p-5">
        <ThemedText type="default" className="text-center">
          Для цього артикулу немає запитів
        </ThemedText>
      </GlassCard>
    );
  }

  return <ContainerComponent data={asksQuery.data} />;
}
