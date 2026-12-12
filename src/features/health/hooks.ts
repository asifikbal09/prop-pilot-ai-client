"use client";

import { useQuery } from "@tanstack/react-query";
import { healthApi } from "./api";

export const healthKeys = {
  all: ["health"] as const,
  app: () => [...healthKeys.all, "app"] as const,
  db: () => [...healthKeys.all, "db"] as const,
};

export function useAppHealth() {
  return useQuery({
    queryKey: healthKeys.app(),
    queryFn: healthApi.getAppHealth,
  });
}

export function useDbHealth() {
  return useQuery({
    queryKey: healthKeys.db(),
    queryFn: healthApi.getDbHealth,
  });
}
