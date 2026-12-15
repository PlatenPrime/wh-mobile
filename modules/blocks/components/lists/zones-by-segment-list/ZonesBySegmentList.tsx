import type { ZoneWithSegmentDto } from "@/modules/blocks/api/types";
import type { ZoneSegmentNavContext } from "@/modules/blocks/components/cards/zone-by-segment-card";
import { ZonesBySegmentListView } from "./ZonesBySegmentListView";

interface ZonesBySegmentListProps {
  zones: ZoneWithSegmentDto[] | undefined;
  navContext?: ZoneSegmentNavContext;
  refreshing?: boolean;
  onRefresh?: () => void;
}

export function ZonesBySegmentList({
  zones,
  navContext,
  refreshing,
  onRefresh,
}: ZonesBySegmentListProps) {
  return (
    <ZonesBySegmentListView
      zones={zones}
      navContext={navContext}
      refreshing={refreshing}
      onRefresh={onRefresh}
    />
  );
}
