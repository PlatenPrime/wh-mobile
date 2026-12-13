import { apiRequest } from "@/lib/api/http-client";
import type { GetAsksByArtikulResponse } from "@/modules/asks/api/types/dto";

export interface GetAsksByArtikulParams {
  artikul: string;
  signal?: AbortSignal;
}

export const getAsksByArtikul = async ({
  artikul,
  signal,
}: GetAsksByArtikulParams): Promise<GetAsksByArtikulResponse> => {
  const query = new URLSearchParams({
    artikul,
  });

  return apiRequest<GetAsksByArtikulResponse>(
    `asks/by-artikul?${query.toString()}`,
    {
      signal,
      errorMessage: "Failed to fetch asks by artikul",
    },
  );
};
