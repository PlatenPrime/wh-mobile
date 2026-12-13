import { apiRequest } from "@/lib/api/http-client";
import { unwrapSuccessData } from "@/lib/api/unwrap-success-data";
import type { AskDto } from "@/modules/asks/api/types/dto";

export interface UpdateAskActionsRequest {
  action: string;
  userId: string;
}

export const updateAskActionsById = async (
  id: string,
  data: UpdateAskActionsRequest,
  signal?: AbortSignal,
): Promise<AskDto> => {
  const response = await apiRequest<unknown>(`asks/${id}/actions`, {
    method: "PATCH",
    body: data,
    signal,
    errorMessage: "Failed to update ask actions",
  });
  return unwrapSuccessData<AskDto>(response);
};
