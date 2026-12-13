import { apiRequest } from "@/lib/api/http-client";
import type { AskDto } from "@/modules/asks/api/types/dto";

export interface PullAskRequest {
  solverId: string;
  action: string;
  pullAskData: {
    palletData: {
      _id: string;
      title: string;
    };
    quant: number;
    boxes: number;
  };
}

export const pullAskById = async (
  id: string,
  payload: PullAskRequest,
  signal?: AbortSignal,
): Promise<AskDto> => {
  return apiRequest<AskDto>(`asks/${id}/pull`, {
    method: "PATCH",
    body: payload,
    signal,
    errorMessage: "Failed to pull ask",
  });
};
