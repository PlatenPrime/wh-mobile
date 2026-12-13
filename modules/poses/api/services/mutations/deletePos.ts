import { apiRequest } from "@/lib/api/http-client";

export const deletePos = async (
  id: string,
  signal?: AbortSignal,
): Promise<void> => {
  await apiRequest<unknown>(`poses/${id}`, {
    method: "DELETE",
    signal,
    errorMessage: "Failed to delete pos",
  });
};
