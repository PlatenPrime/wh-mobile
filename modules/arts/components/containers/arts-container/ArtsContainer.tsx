import type { ArtDto } from "@/modules/arts/api/types/dto";
import { ArtsContainerView } from "./ArtsContainerView";

interface ArtsContainerProps {
  data: ArtDto[];
  isFetchingNextPage: boolean;
  hasNextPage: boolean;
  fetchNextPage: () => void;
  search: string;
  onSearchChange: React.Dispatch<React.SetStateAction<string>>;
  isSearchPending?: boolean;
  refreshing?: boolean;
  onRefresh?: () => void;
}

export function ArtsContainer({
  data,
  isFetchingNextPage,
  hasNextPage,
  fetchNextPage,
  search,
  onSearchChange,
  isSearchPending,
  refreshing,
  onRefresh,
}: ArtsContainerProps) {
  const handleEndReached = () => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  };

  return (
    <ArtsContainerView
      data={data}
      isFetchingNextPage={isFetchingNextPage}
      search={search}
      onSearchChange={onSearchChange}
      isSearchPending={isSearchPending}
      onEndReached={handleEndReached}
      refreshing={refreshing}
      onRefresh={onRefresh}
    />
  );
}
