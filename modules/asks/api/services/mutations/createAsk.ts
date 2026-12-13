import { apiRequest } from "@/lib/api/http-client";
import type { AskDto } from "@/modules/asks/api/types/dto";

export interface CreateAskRequest {
  artikul: string;
  nameukr?: string;
  quant?: number;
  com?: string;
  sklad?: "pogrebi" | "merezhi";
  zone?: string;
  askerId: string;
}

export const createAsk = async (
  data: CreateAskRequest,
  signal?: AbortSignal,
): Promise<AskDto> => {
  return apiRequest<AskDto>("asks", {
    method: "POST",
    body: data,
    signal,
    errorMessage: "Failed to create ask",
  });
};
