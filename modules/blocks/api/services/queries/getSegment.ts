import { apiRequest } from "@/lib/api/http-client";
import { unwrapEntity } from "@/lib/api/unwrap-entity";
import type { SegmentDto } from "@/modules/blocks/api/types";

export const getSegment = async (
  id: string,
  signal?: AbortSignal,
): Promise<SegmentDto | null> => {
  const response = await apiRequest<unknown>(`segs/${id}`, {
    signal,
    errorMessage: "Failed to fetch segment",
  });
  return unwrapEntity<SegmentDto>(response);
};
