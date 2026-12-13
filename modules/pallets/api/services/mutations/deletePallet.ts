import { apiRequest } from "@/lib/api/http-client";

export const deletePallet = async (
  id: string,
  signal?: AbortSignal,
): Promise<void> => {
  await apiRequest<unknown>(`pallets/${id}`, {
    method: "DELETE",
    signal,
    errorMessage: "Failed to delete pallet",
  });
};
