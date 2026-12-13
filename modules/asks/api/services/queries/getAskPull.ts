import { apiRequest } from "@/lib/api/http-client";
import { unwrapData } from "@/lib/api/unwrap-data";
import type { GetAskPullResponse } from "@/modules/asks/api/types/dto";

export const getAskPull = async (
  id: string,
  signal?: AbortSignal,
): Promise<GetAskPullResponse> => {
  const response = await apiRequest<unknown>(`asks/${id}/pull`, {
    signal,
    errorMessage: "Failed to fetch ask pull",
  });
  return unwrapData<GetAskPullResponse>(response);
};
