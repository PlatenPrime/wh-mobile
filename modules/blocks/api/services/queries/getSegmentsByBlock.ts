import { apiRequest } from "@/lib/api/http-client";
import { unwrapEntity } from "@/lib/api/unwrap-entity";
import type { SegmentDto } from "@/modules/blocks/api/types";

export const getSegmentsByBlock = async (
  blockId: string,
  signal?: AbortSignal,
): Promise<SegmentDto[] | null> => {
  const response = await apiRequest<unknown>(`segs/by-block/${blockId}`, {
    signal,
    errorMessage: "Failed to fetch segments by block",
  });
  return unwrapEntity<SegmentDto[]>(response);
};
