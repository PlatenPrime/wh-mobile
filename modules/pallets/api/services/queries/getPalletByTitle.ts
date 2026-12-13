import { apiRequest } from "@/lib/api/http-client";
import { unwrapData } from "@/lib/api/unwrap-data";
import type { IPallet } from "@/modules/pallets/api/types";

export const getPalletByTitle = async (
  title: string,
  signal?: AbortSignal,
): Promise<IPallet> => {
  const response = await apiRequest<unknown>(
    `pallets/by-title/${encodeURIComponent(title)}`,
    {
      signal,
      errorMessage: "Failed to fetch pallet",
    },
  );
  return unwrapData<IPallet>(response);
};
