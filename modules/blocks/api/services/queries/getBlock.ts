import { apiRequest } from "@/lib/api/http-client";
import { unwrapEntity } from "@/lib/api/unwrap-entity";
import type { BlockDto } from "@/modules/blocks/api/types";

export const getBlock = async (
  id: string,
  signal?: AbortSignal,
): Promise<BlockDto | null> => {
  const response = await apiRequest<unknown>(`blocks/${id}`, {
    signal,
    errorMessage: "Failed to fetch block",
  });
  return unwrapEntity<BlockDto>(response);
};
