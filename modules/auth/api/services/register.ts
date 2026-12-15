import { apiRequest } from "@/lib/api/http-client";
import type { RegisterData } from "@/modules/auth/api/types";

export async function register(data: RegisterData) {
  return apiRequest(`auth/register`, {
    method: "POST",
    body: data,
    auth: "none",
    errorMessage: "Помилка реєстрації",
  });
}
