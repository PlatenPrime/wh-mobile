import { apiRequest } from "@/lib/api/http-client";
import type { GetAsksByArtikulResponse } from "@/modules/asks/api/types/dto";

export interface GetAsksByArtikulParams {
  artikul: string;
  signal?: AbortSignal;
}

type WireAsksByArtikul = GetAsksByArtikulResponse & { message?: string };

export const getAsksByArtikul = async ({
  artikul,
  signal,
}: GetAsksByArtikulParams): Promise<GetAsksByArtikulResponse> => {
  const query = new URLSearchParams({ artikul });

  const response = await apiRequest<WireAsksByArtikul>(
    `asks/by-artikul?${query.toString()}`,
    {
      signal,
      errorMessage: "Failed to fetch asks by artikul",
    },
  );

  return {
    data: response.data,
    artikul: response.artikul,
    count: response.count,
    newCount: response.newCount,
    processingCount: response.processingCount,
    completedCount: response.completedCount,
    rejectedCount: response.rejectedCount,
  };
};
