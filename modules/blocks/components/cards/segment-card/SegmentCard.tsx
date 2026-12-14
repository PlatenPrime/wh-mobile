import type { SegmentDto } from "@/modules/blocks/api/types";
import { useRouter } from "expo-router";
import { SegmentCardView } from "./SegmentCardView";

interface SegmentCardProps {
  segment: SegmentDto;
  blockId: string;
}

export function SegmentCard({ segment, blockId }: SegmentCardProps) {
  const router = useRouter();

  const handlePress = () => {
    router.push({
      pathname: "/(tabs)/warehouse/blocks/[id]/segments/[segId]",
      params: { id: blockId, segId: segment._id },
    });
  };

  const zoneTitles = segment.zones.map((zone) => zone.title).join(", ");

  return (
    <SegmentCardView
      title={zoneTitles || `Сегмент ${segment.order}`}
      order={segment.order}
      sector={segment.sector}
      onPress={handlePress}
    />
  );
}
