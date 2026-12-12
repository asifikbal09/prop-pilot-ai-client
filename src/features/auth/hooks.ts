"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  clearAccessToken,
  getAccessToken,
  setAccessToken,
} from "@/lib/api/token";
import { authApi } from "./api";
import type {
  LoginPayload,
  PasswordChangePayload,
  RegisterPayload,
  User,
} from "./types";

export const authKeys = {
  all: ["auth"] as const,
  me: () => [...authKeys.all, "me"] as const,
};

export function useCurrentUser() {
  return useQuery<User | null>({
    queryKey: authKeys.me(),
    queryFn: async () => {
      if (!getAccessToken()) return null;
      try {
        return await authApi.me();
      } catch {
        return null;
      }
    },
    staleTime: 5 * 60 * 1000,
    retry: false,
  });
}

export function useLogin(redirectTo = "/") {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: async (payload: LoginPayload) => {
      const token = await authApi.login(payload);
      setAccessToken(token.access_token);
      return authApi.me();
    },
    onSuccess: (user) => {
      queryClient.setQueryData(authKeys.me(), user);
      toast.success("Signed in");
      router.push(redirectTo);
    },
    onError: (error: Error) => {
      clearAccessToken();
      toast.error(error.message || "Could not sign in");
    },
  });
}

export function useRegister() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: async (payload: RegisterPayload) => {
      await authApi.register(payload);
      const token = await authApi.login({
        email: payload.email,
        password: payload.password,
      });
      setAccessToken(token.access_token);
      return authApi.me();
    },
    onSuccess: (user) => {
      queryClient.setQueryData(authKeys.me(), user);
      toast.success("Account created");
      router.push("/account");
    },
    onError: (error: Error) => {
      clearAccessToken();
      toast.error(error.message || "Could not create account");
    },
  });
}

export function useChangePassword() {
  return useMutation({
    mutationFn: (payload: PasswordChangePayload) =>
      authApi.changePassword(payload),
    onSuccess: (res) => {
      toast.success(res.detail || "Password updated");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Could not update password");
    },
  });
}

export function useLogout() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return () => {
    clearAccessToken();
    queryClient.setQueryData(authKeys.me(), null);
    queryClient.removeQueries({
      predicate: (query) => query.queryKey[0] !== "health",
    });
    toast.success("Signed out");
    router.push("/");
  };
}
