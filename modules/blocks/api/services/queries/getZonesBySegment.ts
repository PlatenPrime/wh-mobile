import { apiRequest } from "@/lib/api/http-client";
import type { ZonesBySegmentResponse } from "@/modules/blocks/api/types";

export const getZonesBySegment = async (
  segId: string,
  signal?: AbortSignal,
): Promise<ZonesBySegmentResponse> => {
  return apiRequest<ZonesBySegmentResponse>(`segs/${segId}/zones`, {
    signal,
    errorMessage: "Failed to fetch zones by segment",
  });
};
