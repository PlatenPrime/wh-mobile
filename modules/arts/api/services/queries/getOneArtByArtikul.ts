import { apiRequest } from "@/lib/api/http-client";
import { unwrapEntity } from "@/lib/api/unwrap-entity";
import type { ArtDto } from "@/modules/arts/api/types/dto";

export const getOneArtByArtikul = async (
  artikul: string,
  signal?: AbortSignal,
): Promise<ArtDto | null> => {
  const response = await apiRequest<unknown>(`arts/artikul/${artikul}`, {
    signal,
    errorMessage: "Failed to fetch art",
  });
  return unwrapEntity<ArtDto>(response);
};
