export type Role = "user" | "admin";

export interface User {
  id: string;
  email: string;
  full_name: string;
  is_active: boolean;
  role: Role;
}

export interface RegisterPayload {
  email: string;
  full_name: string;
  password: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface PasswordChangePayload {
  current_password: string;
  new_password: string;
}

export interface TokenResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
}

export interface MessageResponse {
  detail: string;
}
