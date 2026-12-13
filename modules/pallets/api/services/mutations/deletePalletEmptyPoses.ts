import { apiRequest } from "@/lib/api/http-client";

export interface DeletePalletEmptyPosesResponse {
  message: string;
}

export const deletePalletEmptyPoses = async (
  id: string,
  signal?: AbortSignal,
): Promise<DeletePalletEmptyPosesResponse> => {
  return apiRequest<DeletePalletEmptyPosesResponse>(
    `pallets/${id}/empty-poses`,
    {
      method: "DELETE",
      signal,
      errorMessage: "Failed to delete empty poses",
    },
  );
};
