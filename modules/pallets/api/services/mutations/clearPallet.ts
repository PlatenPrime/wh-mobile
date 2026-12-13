import { apiRequest } from "@/lib/api/http-client";
import type { ClearPalletResponse } from "@/modules/pallets/api/types";

export const clearPallet = async (
  id: string,
  signal?: AbortSignal,
): Promise<ClearPalletResponse> => {
  return apiRequest<ClearPalletResponse>(`pallets/${id}/poses`, {
    method: "DELETE",
    signal,
    errorMessage: "Failed to clear pallet",
  });
};
