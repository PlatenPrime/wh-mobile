import { apiRequest } from "@/lib/api/http-client";
import { unwrapSuccessData } from "@/lib/api/unwrap-success-data";
import type { IPos, UpdatePosDto } from "@/modules/poses/api/types";

export const updatePos = async (
  id: string,
  data: UpdatePosDto,
  signal?: AbortSignal,
): Promise<IPos> => {
  const response = await apiRequest<unknown>(`poses/${id}`, {
    method: "PUT",
    body: data,
    signal,
    errorMessage: "Failed to update pos",
  });
  // Live PUT /poses/:id returns the raw IPos; keep { data } as a fallback.
  return unwrapSuccessData<IPos>(response);
};
