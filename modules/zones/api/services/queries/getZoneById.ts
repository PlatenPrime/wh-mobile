import { apiRequest } from "@/lib/api/http-client";
import type { ZoneResponse } from "@/modules/zones/api/types/dto";

export const getZoneById = async (
  zoneId: string,
  signal?: AbortSignal,
): Promise<ZoneResponse> => {
  return apiRequest<ZoneResponse>(`zones/${zoneId}`, {
    signal,
    errorMessage: "Failed to fetch zone",
  });
};
