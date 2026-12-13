import { apiRequest } from "@/lib/api/http-client";
import type { AskDto } from "@/modules/asks/api/types/dto";

export const rejectAskById = async (
  id: string,
  solverId: string,
  signal?: AbortSignal,
): Promise<AskDto> => {
  return apiRequest<AskDto>(`asks/${id}/reject`, {
    method: "PATCH",
    body: { solverId },
    signal,
    errorMessage: "Failed to reject ask",
  });
};
