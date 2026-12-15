import type { ZoneWithSegmentDto } from "@/modules/blocks/api/types";
import {
  ZoneBySegmentCardView,
  type ZoneSegmentNavContext,
} from "./ZoneBySegmentCardView";

interface ZoneBySegmentCardProps {
  zone: ZoneWithSegmentDto;
  navContext?: ZoneSegmentNavContext;
}

export function ZoneBySegmentCard({
  zone,
  navContext,
}: ZoneBySegmentCardProps) {
  return (
    <ZoneBySegmentCardView
      zoneId={zone._id}
      zoneTitle={zone.title}
      bar={zone.bar}
      sector={zone.sector}
      navContext={navContext}
    />
  );
}
