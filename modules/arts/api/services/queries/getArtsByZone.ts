import { apiRequest } from "@/lib/api/http-client";
import type { ArtDto } from "@/modules/arts/api/types/dto";

export interface ArtsByZoneResponse {
  data: ArtDto[];
  total: number;
}

export const getArtsByZone = async (
  zone: string,
  signal?: AbortSignal,
): Promise<ArtsByZoneResponse> => {
  return apiRequest<ArtsByZoneResponse>(`arts/zone/${zone}`, {
    signal,
    errorMessage: "Failed to fetch arts by zone",
  });
};
