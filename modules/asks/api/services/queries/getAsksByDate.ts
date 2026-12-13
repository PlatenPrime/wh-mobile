import { apiRequest } from "@/lib/api/http-client";
import type { GetAsksByDateResponse } from "@/modules/asks/api/types/dto";

export interface GetAsksByDateParams {
  date: string;
  signal?: AbortSignal;
}

type WireAsksByDate = GetAsksByDateResponse & { message?: string };

export const getAsksByDate = async ({
  date,
  signal,
}: GetAsksByDateParams): Promise<GetAsksByDateResponse> => {
  const query = new URLSearchParams({ date });

  const response = await apiRequest<WireAsksByDate>(
    `asks/by-date?${query.toString()}`,
    {
      signal,
      errorMessage: "Failed to fetch asks",
    },
  );

  return {
    data: response.data,
    date: response.date,
    count: response.count,
    newCount: response.newCount,
    processingCount: response.processingCount,
    completedCount: response.completedCount,
    rejectedCount: response.rejectedCount,
  };
};
