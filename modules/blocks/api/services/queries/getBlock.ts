import { apiRequest } from "@/lib/api/http-client";
import type { BlockResponse } from "@/modules/blocks/api/types";

export const getBlock = async (
  id: string,
  signal?: AbortSignal,
): Promise<BlockResponse> => {
  return apiRequest<BlockResponse>(`blocks/${id}`, {
    signal,
    errorMessage: "Failed to fetch block",
  });
};
