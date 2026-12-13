import { apiRequest } from "@/lib/api/http-client";
import { unwrapData } from "@/lib/api/unwrap-data";
import type { ZoneDto } from "@/modules/zones/api/types/dto";

export const getZoneById = async (
  zoneId: string,
  signal?: AbortSignal,
): Promise<ZoneDto> => {
  const response = await apiRequest<unknown>(`zones/${zoneId}`, {
    signal,
    errorMessage: "Failed to fetch zone",
  });
  return unwrapData<ZoneDto>(response);
};
