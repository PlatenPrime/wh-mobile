import { apiRequest } from "@/lib/api/http-client";
import { unwrapData } from "@/lib/api/unwrap-data";
import type { CreatePalletDto, IPallet } from "@/modules/pallets/api/types";

export const createPallet = async (
  data: CreatePalletDto,
  signal?: AbortSignal,
): Promise<IPallet> => {
  const response = await apiRequest<unknown>("pallets", {
    method: "POST",
    body: data,
    signal,
    errorMessage: "Failed to create pallet",
  });
  return unwrapData<IPallet>(response);
};
