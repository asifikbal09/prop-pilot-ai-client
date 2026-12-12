import { apiClient } from "@/lib/api/client";
import type { AppHealth, DatabaseHealth } from "./types";

export const healthApi = {
  getAppHealth: () => apiClient.get<AppHealth>("/health", { skipAuth: true }),
  getDbHealth: () =>
    apiClient.get<DatabaseHealth>("/health/db", { skipAuth: true }),
};
