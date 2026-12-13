import { apiRequest } from "@/lib/api/http-client";
import type {
  CreatePalletDto,
  PalletResponse,
} from "@/modules/pallets/api/types";

export const createPallet = async (
  data: CreatePalletDto,
  signal?: AbortSignal,
): Promise<PalletResponse> => {
  return apiRequest<PalletResponse>("pallets", {
    method: "POST",
    body: data,
    signal,
    errorMessage: "Failed to create pallet",
  });
};
