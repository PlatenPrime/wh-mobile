import { apiRequest } from "@/lib/api/http-client";
import type { DeletePalletResponse } from "@/modules/pallets/api/types";

export const deletePallet = async (
  id: string,
  signal?: AbortSignal,
): Promise<DeletePalletResponse> => {
  return apiRequest<DeletePalletResponse>(`pallets/${id}`, {
    method: "DELETE",
    signal,
    errorMessage: "Failed to delete pallet",
  });
};
