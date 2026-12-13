import { apiRequest } from "@/lib/api/http-client";

export const deleteRow = async (
  rowId: string,
  signal?: AbortSignal,
): Promise<void> => {
  await apiRequest<unknown>(`rows/${rowId}`, {
    method: "DELETE",
    signal,
    errorMessage: "Failed to delete row",
  });
};
