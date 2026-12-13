import { apiRequest } from "@/lib/api/http-client";
import type {
  PalletResponse,
  UpdatePalletDto,
} from "@/modules/pallets/api/types";

export const updatePallet = async (
  id: string,
  data: UpdatePalletDto,
  signal?: AbortSignal,
): Promise<PalletResponse> => {
  return apiRequest<PalletResponse>(`pallets/${id}`, {
    method: "PUT",
    body: data,
    signal,
    errorMessage: "Failed to update pallet",
  });
};
