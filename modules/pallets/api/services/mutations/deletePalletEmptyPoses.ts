import { apiRequest } from "@/lib/api/http-client";

export const deletePalletEmptyPoses = async (
  id: string,
  signal?: AbortSignal,
): Promise<void> => {
  await apiRequest<unknown>(`pallets/${id}/empty-poses`, {
    method: "DELETE",
    signal,
    errorMessage: "Failed to delete empty poses",
  });
};
