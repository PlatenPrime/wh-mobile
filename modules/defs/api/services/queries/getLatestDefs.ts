import { apiRequest } from "@/lib/api/http-client";
import { unwrapEntity } from "@/lib/api/unwrap-entity";
import type { Def } from "@/modules/defs/api/types/dto";

export const getLatestDefs = async (
  signal?: AbortSignal,
): Promise<Def | null> => {
  const response = await apiRequest<unknown>("defs/latest", {
    signal,
    timeoutMs: 60_000,
    timeoutMessage:
      "Розрахунок дефіцитів перевищив час очікування. Спробуйте ще раз.",
    errorMessage: "Failed to fetch latest defs",
  });
  return unwrapEntity<Def>(response);
};
