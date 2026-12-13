import { apiRequest } from "@/lib/api/http-client";
import type { GetPosesByArtikulResponse } from "@/modules/poses/api/types";

export const getPosesByArtikul = async (
  artikul: string,
  signal?: AbortSignal,
): Promise<GetPosesByArtikulResponse> => {
  const data = await apiRequest<unknown>(`poses/by-artikul/${artikul}`, {
    signal,
    errorMessage: "Failed to fetch poses by artikul",
  });

  // Проверяем структуру ответа (может быть обернут в { success, data })
  if (
    typeof data === "object" &&
    data !== null &&
    "success" in data &&
    "data" in data
  ) {
    return (data as { success: boolean; data: GetPosesByArtikulResponse }).data;
  }

  return data as GetPosesByArtikulResponse;
};
