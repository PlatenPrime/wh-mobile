import { apiRequest } from "@/lib/api/http-client";
import { unwrapEntityOrData } from "@/lib/api/unwrap-entity-or-data";
import type { AskDto } from "@/modules/asks/api/types/dto";

export const getAskById = async (
  id: string,
  signal?: AbortSignal,
): Promise<AskDto | null> => {
  const response = await apiRequest<unknown>(`asks/${id}`, {
    signal,
    errorMessage: "Failed to fetch ask",
  });
  return unwrapEntityOrData<AskDto>(response);
};
