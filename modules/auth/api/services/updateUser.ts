import { apiRequest } from "@/lib/api/http-client";
import type { UpdateUserData } from "@/modules/auth/api/types";

export async function updateUser(
  userId: string,
  data: UpdateUserData,
  token: string,
) {
  return apiRequest(`auth/users/${userId}`, {
    method: "PUT",
    body: data,
    auth: { token },
    errorMessage: "Помилка оновлення профілю",
  });
}
