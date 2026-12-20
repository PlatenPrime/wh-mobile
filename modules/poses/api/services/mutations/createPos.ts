import { apiRequest } from "@/lib/api/http-client";
import { unwrapSuccessData } from "@/lib/api/unwrap-success-data";
import type { CreatePosDto, IPos } from "@/modules/poses/api/types";

export const createPos = async (
  data: CreatePosDto,
  signal?: AbortSignal,
): Promise<IPos> => {
  const response = await apiRequest<unknown>("poses", {
    method: "POST",
    body: data,
    signal,
    errorMessage: "Failed to create pos",
  });
  // Live POST /poses returns the raw IPos; keep { data } as a fallback.
  return unwrapSuccessData<IPos>(response);
};
