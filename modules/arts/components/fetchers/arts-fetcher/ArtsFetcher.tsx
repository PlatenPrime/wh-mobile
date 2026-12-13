import { useState } from "react";
import type { ComponentType } from "react";
import type { ArtDto } from "@/modules/arts/api/types/dto";
import { useArtsInfiniteQuery } from "@/modules/arts/api/hooks/queries/useArtsInfiniteQuery";
import { ArtsContainer } from "@/modules/arts/components/containers/arts-container/ArtsContainer";
import { ArtsContainerSkeleton } from "@/modules/arts/components/containers/arts-container/ArtsContainerSkeleton";
import { ErrorView } from "@/components/error-view/ErrorView";
import { EmptyView } from "@/components/empty-view/EmptyView";

interface ArtsFetcherProps {
  ContainerComponent?: ComponentType<{
    data: ArtDto[];
    isFetchingNextPage: boolean;
    hasNextPage: boolean;
    fetchNextPage: () => void;
    search: string;
    onSearchChange: React.Dispatch<React.SetStateAction<string>>;
    refreshing?: boolean;
    onRefresh?: () => void;
  }>;
  SkeletonComponent?: ComponentType;
  limit?: number;
  initialSearch?: string;
}

export function ArtsFetcher({
  ContainerComponent = ArtsContainer,
  SkeletonComponent = ArtsContainerSkeleton,
  limit = 20,
  initialSearch = "",
}: ArtsFetcherProps) {
  const [search, setSearch] = useState(initialSearch);

  const {
    data,
    isLoading,
    isFetchingNextPage,
    fetchNextPage,
    hasNextPage,
    error,
    refetch,
    isRefetching,
  } = useArtsInfiniteQuery({
    limit,
    search,
  });

  if (isLoading) return <SkeletonComponent />;

  if (error) {
    return <ErrorView error={error} onRetry={() => void refetch()} />;
  }

  if (!data) {
    return (
      <EmptyView
        title="Немає даних"
        message="Немає даних для відображення"
        onRetry={() => void refetch()}
      />
    );
  }

  const flatData = data.pages.flatMap((page) => page.data) ?? [];

  return (
    <ContainerComponent
      data={flatData}
      isFetchingNextPage={isFetchingNextPage}
      hasNextPage={hasNextPage ?? false}
      fetchNextPage={fetchNextPage}
      search={search}
      onSearchChange={setSearch}
      refreshing={isRefetching}
      onRefresh={() => void refetch()}
    />
  );
}
