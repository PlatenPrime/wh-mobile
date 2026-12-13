import { apiRequest } from "@/lib/api/http-client";
import type { PalletResponse } from "@/modules/pallets/api/types";

export const getPalletById = async (
  id: string,
  signal?: AbortSignal,
): Promise<PalletResponse> => {
  return apiRequest<PalletResponse>(`pallets/${id}`, {
    signal,
    errorMessage: "Failed to fetch pallet",
  });
};
