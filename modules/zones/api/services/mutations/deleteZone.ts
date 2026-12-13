import { apiRequest } from "@/lib/api/http-client";
import type { DeleteZoneResponse } from "@/modules/zones/api/types/dto";

export const deleteZone = async (
  zoneId: string,
  signal?: AbortSignal,
): Promise<DeleteZoneResponse> => {
  return apiRequest<DeleteZoneResponse>(`zones/${zoneId}`, {
    method: "DELETE",
    signal,
    errorMessage: "Failed to delete zone",
  });
};
