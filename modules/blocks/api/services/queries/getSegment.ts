import { apiRequest } from "@/lib/api/http-client";
import type { SegmentResponse } from "@/modules/blocks/api/types";

export const getSegment = async (
  id: string,
  signal?: AbortSignal,
): Promise<SegmentResponse> => {
  return apiRequest<SegmentResponse>(`segs/${id}`, {
    signal,
    errorMessage: "Failed to fetch segment",
  });
};
