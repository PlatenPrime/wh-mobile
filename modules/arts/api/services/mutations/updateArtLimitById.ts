import { apiRequest } from "@/lib/api/http-client";
import { unwrapSuccessData } from "@/lib/api/unwrap-success-data";
import type { ArtDto } from "@/modules/arts/api/types/dto";

export interface UpdateArtLimitRequest {
  limit: number;
}

export const updateArtLimitById = async (
  id: string,
  data: UpdateArtLimitRequest,
): Promise<ArtDto> => {
  const response = await apiRequest<unknown>(`arts/${id}/limit`, {
    method: "PATCH",
    body: data,
    errorMessage: "Failed to update art limit",
  });
  return unwrapSuccessData<ArtDto>(response);
};
