import { apiRequest } from "@/lib/api/http-client";
import type { CreatePosDto, PosResponse } from "@/modules/poses/api/types";

export const createPos = async (
  data: CreatePosDto,
  signal?: AbortSignal,
): Promise<PosResponse> => {
  return apiRequest<PosResponse>("poses", {
    method: "POST",
    body: data,
    signal,
    errorMessage: "Failed to create pos",
  });
};
