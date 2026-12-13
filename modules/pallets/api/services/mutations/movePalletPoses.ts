import { ApiError } from "@/lib/api/api-error";
import { apiRequest } from "@/lib/api/http-client";
import type { IPallet } from "@/modules/pallets/api/types";

/**
 * Moves poses between pallets. Returns target pallet when the API includes it.
 */
export const movePalletPoses = async (
  sourcePalletId: string,
  targetPalletId: string,
  signal?: AbortSignal,
): Promise<IPallet | null> => {
  const response = await apiRequest<{
    message?: string;
    targetPallet?: IPallet;
  }>("pallets/move-poses", {
    method: "POST",
    body: { sourcePalletId, targetPalletId },
    signal,
    errorMessage: "Failed to move pallet poses",
  });

  if (response == null || typeof response !== "object") {
    throw new ApiError(
      502,
      "Некоректна відповідь сервера: move-poses",
      response,
    );
  }

  return response.targetPallet ?? null;
};
