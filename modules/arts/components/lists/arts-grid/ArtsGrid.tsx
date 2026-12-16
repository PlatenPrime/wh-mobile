import type { ArtDto } from "@/modules/arts/api/types/dto";
import { toArtGridListItem } from "@/modules/arts/components/cards/arts-grid-card/types";
import { useMemo } from "react";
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
  const items = useMemo(
    () => (arts ? arts.map(toArtGridListItem) : undefined),
    [arts],
  );

  return (
    <ArtsGridView
      arts={items}
      search={search}
      onEndReached={onEndReached}
      onEndReachedThreshold={onEndReachedThreshold}
      refreshing={refreshing}
      onRefresh={onRefresh}
    />
  );
}
