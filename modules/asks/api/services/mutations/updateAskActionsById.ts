import { apiRequest } from "@/lib/api/http-client";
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
  return apiRequest<AskDto>(`asks/${id}/actions`, {
    method: "PATCH",
    body: data,
    signal,
    errorMessage: "Failed to update ask actions",
  });
};
