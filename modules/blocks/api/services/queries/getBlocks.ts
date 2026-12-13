import { apiRequest } from "@/lib/api/http-client";
import type { BlocksResponseDto } from "@/modules/blocks/api/types";

export const getBlocks = async (
  signal?: AbortSignal,
): Promise<BlocksResponseDto> => {
  return apiRequest<BlocksResponseDto>("blocks", {
    signal,
    errorMessage: "Failed to fetch blocks",
  });
};
