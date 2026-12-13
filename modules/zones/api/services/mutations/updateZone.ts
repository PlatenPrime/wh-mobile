import { apiRequest } from "@/lib/api/http-client";
import { unwrapData } from "@/lib/api/unwrap-data";
import type { UpdateZoneDto, ZoneDto } from "@/modules/zones/api/types/dto";

export const updateZone = async (
  zoneId: string,
  data: UpdateZoneDto,
  signal?: AbortSignal,
): Promise<ZoneDto> => {
  const responseData = await apiRequest<unknown>(`zones/${zoneId}`, {
    method: "PUT",
    body: data,
    signal,
    errorMessage: "Failed to update zone",
  });
  return unwrapData<ZoneDto>(
    responseData,
    "Failed to update zone: missing data in response",
  );
};
