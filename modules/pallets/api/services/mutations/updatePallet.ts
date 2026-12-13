import { apiRequest } from "@/lib/api/http-client";
import { unwrapData } from "@/lib/api/unwrap-data";
import type { IPallet, UpdatePalletDto } from "@/modules/pallets/api/types";

export const updatePallet = async (
  id: string,
  data: UpdatePalletDto,
  signal?: AbortSignal,
): Promise<IPallet> => {
  const response = await apiRequest<unknown>(`pallets/${id}`, {
    method: "PUT",
    body: data,
    signal,
    errorMessage: "Failed to update pallet",
  });
  return unwrapData<IPallet>(response);
};
