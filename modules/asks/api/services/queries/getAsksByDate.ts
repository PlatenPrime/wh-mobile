import { apiRequest } from "@/lib/api/http-client";
import type { GetAsksByDateResponse } from "@/modules/asks/api/types/dto";

export interface GetAsksByDateParams {
  date: string; // формат даты в виде строки (например, "2024-01-15")
  signal?: AbortSignal;
}

export const getAsksByDate = async ({
  date,
  signal,
}: GetAsksByDateParams): Promise<GetAsksByDateResponse> => {
  const query = new URLSearchParams({
    date,
  });

  return apiRequest<GetAsksByDateResponse>(`asks/by-date?${query.toString()}`, {
    signal,
    errorMessage: "Failed to fetch asks",
  });
};
