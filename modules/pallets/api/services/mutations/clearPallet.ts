import { apiRequest } from "@/lib/api/http-client";

export const clearPallet = async (
  id: string,
  signal?: AbortSignal,
): Promise<void> => {
  await apiRequest<unknown>(`pallets/${id}/poses`, {
    method: "DELETE",
    signal,
    errorMessage: "Failed to clear pallet",
  });
};
