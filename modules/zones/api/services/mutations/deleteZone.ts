import { apiRequest } from "@/lib/api/http-client";
import { unwrapData } from "@/lib/api/unwrap-data";
import type { ZoneDto } from "@/modules/zones/api/types/dto";

export const deleteZone = async (
  zoneId: string,
  signal?: AbortSignal,
): Promise<ZoneDto> => {
  const response = await apiRequest<unknown>(`zones/${zoneId}`, {
    method: "DELETE",
    signal,
    errorMessage: "Failed to delete zone",
  });
  return unwrapData<ZoneDto>(response);
};
