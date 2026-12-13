import { apiRequest } from "@/lib/api/http-client";
import type { PalletResponse } from "@/modules/pallets/api/types";

export const getPalletByTitle = async (
  title: string,
  signal?: AbortSignal,
): Promise<PalletResponse> => {
  return apiRequest<PalletResponse>(
    `pallets/by-title/${encodeURIComponent(title)}`,
    {
      signal,
      errorMessage: "Failed to fetch pallet",
    },
  );
};
