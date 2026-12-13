import { apiRequest } from "@/lib/api/http-client";
import type { IPallet } from "@/modules/pallets/api/types";

export interface MovePalletPosesResponse {
  message: string;
  targetPallet?: IPallet;
}

export const movePalletPoses = async (
  sourcePalletId: string,
  targetPalletId: string,
  signal?: AbortSignal,
): Promise<MovePalletPosesResponse> => {
  return apiRequest<MovePalletPosesResponse>("pallets/move-poses", {
    method: "POST",
    body: { sourcePalletId, targetPalletId },
    signal,
    errorMessage: "Failed to move pallet poses",
  });
};
