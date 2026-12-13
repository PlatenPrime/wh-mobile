import { apiRequest } from "@/lib/api/http-client";
import type { ArtResponse } from "@/modules/arts/api/types/dto";

export const getOneArtByArtikul = async (
  artikul: string,
  signal?: AbortSignal,
): Promise<ArtResponse> => {
  return apiRequest<ArtResponse>(`arts/artikul/${artikul}`, {
    signal,
    errorMessage: "Failed to fetch art",
  });
};
