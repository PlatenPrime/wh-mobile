import { apiRequest } from "@/lib/api/http-client";
import { unwrapEntity } from "@/lib/api/unwrap-entity";
import type { BtradeArtInfoDto } from "@/modules/arts/api/types/dto";

export const getBtradeArtDataByArtikul = async (
  artikul: string,
  signal?: AbortSignal,
): Promise<BtradeArtInfoDto | null> => {
  const response = await apiRequest<unknown>(`arts/btrade/${artikul}`, {
    signal,
    errorMessage: "Failed to fetch btrade art data",
  });
  return unwrapEntity<BtradeArtInfoDto>(response);
};
