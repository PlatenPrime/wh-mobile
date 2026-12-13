import { apiRequest } from "@/lib/api/http-client";

export async function getMe(id: string, token: string) {
  return apiRequest(`auth/me/${id}`, {
    auth: { token },
    errorMessage: "User not found",
  });
}
