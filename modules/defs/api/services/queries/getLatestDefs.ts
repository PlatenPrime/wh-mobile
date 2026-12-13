import { apiRequest } from "@/lib/api/http-client";
import type { GetLatestDefsResponse } from "@/modules/defs/api/types/dto";

export const getLatestDefs = async (
  signal?: AbortSignal,
): Promise<GetLatestDefsResponse> => {
  return apiRequest<GetLatestDefsResponse>("defs/latest", {
    signal,
    timeoutMs: 60_000,
    timeoutMessage:
      "Розрахунок дефіцитів перевищив час очікування. Спробуйте ще раз.",
    errorMessage: "Failed to fetch latest defs",
  });
};
