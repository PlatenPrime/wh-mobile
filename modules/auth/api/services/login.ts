import { apiRequest } from "@/lib/api/http-client";

export async function login(username: string, password: string) {
  return apiRequest(`auth/login`, {
    method: "POST",
    body: { username, password },
    auth: "none",
    errorMessage: "Помилка входу",
  });
}
