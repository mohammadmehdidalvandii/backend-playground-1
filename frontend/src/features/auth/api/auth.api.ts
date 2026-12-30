import { apiRequest } from "../../../shared/api/client";
import type { LoginPayload, LoginResponse } from "../types/auth.types";

export function loginRequest(payload: LoginPayload): Promise<LoginResponse> {
  return apiRequest<LoginResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}