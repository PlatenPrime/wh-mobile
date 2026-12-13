import { apiRequest } from "@/lib/api/http-client";
import { unwrapEntity } from "@/lib/api/unwrap-entity";
import type { ZoneWithSegmentDto } from "@/modules/blocks/api/types";

export const getZonesBySegment = async (
  segId: string,
  signal?: AbortSignal,
): Promise<ZoneWithSegmentDto[] | null> => {
  const response = await apiRequest<unknown>(`segs/${segId}/zones`, {
    signal,
    errorMessage: "Failed to fetch zones by segment",
  });
  return unwrapEntity<ZoneWithSegmentDto[]>(response);
};
