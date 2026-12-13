import { apiRequest } from "@/lib/api/http-client";
import type { GetAsksPullsResponse } from "@/modules/asks/api/types/dto";

export const getAsksPulls = async (
  signal?: AbortSignal,
): Promise<GetAsksPullsResponse> => {
  return apiRequest<GetAsksPullsResponse>("asks/pulls", {
    signal,
    errorMessage: "Failed to fetch asks pulls",
  });
};
