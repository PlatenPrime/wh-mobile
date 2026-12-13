import { apiRequest } from "@/lib/api/http-client";
import { unwrapData } from "@/lib/api/unwrap-data";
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
  return unwrapData<IPos>(response);
};
