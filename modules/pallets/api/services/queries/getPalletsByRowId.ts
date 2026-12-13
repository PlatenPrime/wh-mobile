import { apiRequest } from "@/lib/api/http-client";
import type { PalletShortListResponse } from "@/modules/pallets/api/types";

export const getPalletsByRowId = async (
  rowId: string,
  signal?: AbortSignal,
): Promise<PalletShortListResponse> => {
  return apiRequest<PalletShortListResponse>(`pallets/by-row/${rowId}`, {
    signal,
    errorMessage: "Failed to fetch pallets",
  });
};
