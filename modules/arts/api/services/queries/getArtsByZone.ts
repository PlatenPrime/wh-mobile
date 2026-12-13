import { apiRequest } from "@/lib/api/http-client";
import { unwrapData } from "@/lib/api/unwrap-data";
import type { ArtDto, ArtsByZoneResult } from "@/modules/arts/api/types/dto";

export const getArtsByZone = async (
  zone: string,
  signal?: AbortSignal,
): Promise<ArtsByZoneResult> => {
  const response = await apiRequest<{ data: ArtDto[]; total: number }>(
    `arts/zone/${zone}`,
    {
      signal,
      errorMessage: "Failed to fetch arts by zone",
    },
  );

  return {
    data: unwrapData<ArtDto[]>(response),
    total:
      typeof response.total === "number"
        ? response.total
        : response.data.length,
  };
};
