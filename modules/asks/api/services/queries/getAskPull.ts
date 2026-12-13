import { apiRequest } from "@/lib/api/http-client";
import type { GetAskPullByIdResponse } from "@/modules/asks/api/types/dto";

export const getAskPull = async (
  id: string,
  signal?: AbortSignal,
): Promise<GetAskPullByIdResponse> => {
  return apiRequest<GetAskPullByIdResponse>(`asks/${id}/pull`, {
    signal,
    errorMessage: "Failed to fetch ask pull",
  });
};
