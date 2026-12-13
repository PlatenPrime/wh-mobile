import { apiRequest } from "@/lib/api/http-client";
import type { GetAskByIdResponse } from "@/modules/asks/api/types/dto";

export const getAskById = async (
  id: string,
  signal?: AbortSignal,
): Promise<GetAskByIdResponse> => {
  return apiRequest<GetAskByIdResponse>(`asks/${id}`, {
    signal,
    errorMessage: "Failed to fetch ask",
  });
};
