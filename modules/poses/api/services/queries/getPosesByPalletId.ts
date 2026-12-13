import { apiRequest } from "@/lib/api/http-client";
import type { IPos } from "@/modules/poses/api/types";

export interface GetPosesByPalletIdParams {
  sortBy?: "artikul" | "updatedAt";
  sortOrder?: "asc" | "desc";
}

export const getPosesByPalletId = async (
  palletId: string,
  params?: GetPosesByPalletIdParams,
  signal?: AbortSignal,
): Promise<IPos[]> => {
  const { sortBy = "updatedAt", sortOrder = "desc" } = params || {};

  const query = new URLSearchParams({
    sortBy,
    sortOrder,
  });

  return apiRequest<IPos[]>(`poses/by-pallet/${palletId}?${query.toString()}`, {
    signal,
    errorMessage: "Failed to fetch poses",
  });
};
