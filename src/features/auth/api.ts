import { apiClient } from "@/lib/api/client";
import type {
  LoginPayload,
  MessageResponse,
  PasswordChangePayload,
  RegisterPayload,
  TokenResponse,
  User,
} from "./types";

export const authApi = {
  register: (payload: RegisterPayload) =>
    apiClient.post<User>("/auth/register", payload, { skipAuth: true }),

  /** FastAPI OAuth2PasswordRequestForm expects email in the `username` field. */
  login: ({ email, password }: LoginPayload) =>
    apiClient.postForm<TokenResponse>(
      "/auth/login",
      { username: email, password },
      { skipAuth: true },
    ),

  me: () => apiClient.get<User>("/auth/me"),

  changePassword: (payload: PasswordChangePayload) =>
    apiClient.post<MessageResponse>("/auth/password-change", payload),
};
