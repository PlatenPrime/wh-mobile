import { apiRequest } from "@/lib/api/http-client";
import type { BtradeArtInfoResponse } from "@/modules/arts/api/types/dto";

export const getBtradeArtDataByArtikul = async (
  artikul: string,
  signal?: AbortSignal,
): Promise<BtradeArtInfoResponse> => {
  return apiRequest<BtradeArtInfoResponse>(`arts/btrade/${artikul}`, {
    signal,
    errorMessage: "Failed to fetch btrade art data",
  });
};
