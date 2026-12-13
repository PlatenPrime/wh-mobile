import { apiRequest } from "@/lib/api/http-client";
import { unwrapSuccessData } from "@/lib/api/unwrap-success-data";
import type { AskDto } from "@/modules/asks/api/types/dto";

export const completeAskById = async (
  id: string,
  solverId: string,
  signal?: AbortSignal,
): Promise<AskDto> => {
  const response = await apiRequest<unknown>(`asks/${id}/complete`, {
    method: "PATCH",
    body: { solverId },
    signal,
    errorMessage: "Failed to complete ask",
  });
  return unwrapSuccessData<AskDto>(response);
};
