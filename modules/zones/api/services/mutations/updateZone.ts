import { apiRequest } from "@/lib/api/http-client";
import type { UpdateZoneDto, ZoneDto } from "@/modules/zones/api/types/dto";

export const updateZone = async (
  zoneId: string,
  data: UpdateZoneDto,
  signal?: AbortSignal,
): Promise<ZoneDto> => {
  const responseData = await apiRequest<{ data: ZoneDto }>(`zones/${zoneId}`, {
    method: "PUT",
    body: data,
    signal,
    errorMessage: "Failed to update zone",
  });
  return responseData.data;
};
