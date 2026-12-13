import { apiRequest } from "@/lib/api/http-client";
import { unwrapSuccessData } from "@/lib/api/unwrap-success-data";
import type { GetPosesByArtikulResponse } from "@/modules/poses/api/types";

export const getPosesByArtikul = async (
  artikul: string,
  signal?: AbortSignal,
): Promise<GetPosesByArtikulResponse> => {
  const response = await apiRequest<unknown>(`poses/by-artikul/${artikul}`, {
    signal,
    errorMessage: "Failed to fetch poses by artikul",
  });
  return unwrapSuccessData<GetPosesByArtikulResponse>(response);
};
