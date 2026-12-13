import { apiRequest } from "@/lib/api/http-client";
import { unwrapEntity } from "@/lib/api/unwrap-entity";
import type { BlockDto } from "@/modules/blocks/api/types";

export const getBlocks = async (
  signal?: AbortSignal,
): Promise<BlockDto[] | null> => {
  const response = await apiRequest<unknown>("blocks", {
    signal,
    errorMessage: "Failed to fetch blocks",
  });
  return unwrapEntity<BlockDto[]>(response);
};
