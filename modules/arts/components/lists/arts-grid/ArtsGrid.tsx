import type { ArtDto } from "@/modules/arts/api/types/dto";
import { ArtsGridView } from "./ArtsGridView";

interface GridProps {
  arts: ArtDto[] | undefined;
  search?: string;
  onEndReached?: () => void;
  onEndReachedThreshold?: number;
  refreshing?: boolean;
  onRefresh?: () => void;
}

export function ArtsGrid({
  arts,
  search,
  onEndReached,
  onEndReachedThreshold,
  refreshing,
  onRefresh,
}: GridProps) {
  return (
    <ArtsGridView
      arts={arts}
      search={search}
      onEndReached={onEndReached}
      onEndReachedThreshold={onEndReachedThreshold}
      refreshing={refreshing}
      onRefresh={onRefresh}
    />
  );
}
