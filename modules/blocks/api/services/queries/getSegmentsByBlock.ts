import { apiRequest } from "@/lib/api/http-client";
import type { SegmentsResponseDto } from "@/modules/blocks/api/types";

export const getSegmentsByBlock = async (
  blockId: string,
  signal?: AbortSignal,
): Promise<SegmentsResponseDto> => {
  return apiRequest<SegmentsResponseDto>(`segs/by-block/${blockId}`, {
    signal,
    errorMessage: "Failed to fetch segments by block",
  });
};
