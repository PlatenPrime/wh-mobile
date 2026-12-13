import { apiRequest } from "@/lib/api/http-client";
import { unwrapData } from "@/lib/api/unwrap-data";
import type { IPallet } from "@/modules/pallets/api/types";

export const getPalletById = async (
  id: string,
  signal?: AbortSignal,
): Promise<IPallet> => {
  const response = await apiRequest<unknown>(`pallets/${id}`, {
    signal,
    errorMessage: "Failed to fetch pallet",
  });
  return unwrapData<IPallet>(response);
};
