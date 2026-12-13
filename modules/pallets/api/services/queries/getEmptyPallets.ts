import { apiRequest } from "@/lib/api/http-client";
import type { PalletListResponse } from "@/modules/pallets/api/types";

export const getEmptyPallets = async (
  signal?: AbortSignal,
): Promise<PalletListResponse> => {
  return apiRequest<PalletListResponse>("pallets/empty", {
    signal,
    errorMessage: "Failed to fetch empty pallets",
  });
};
