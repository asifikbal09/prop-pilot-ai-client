import { apiClient, type QueryParams } from "@/lib/api/client";
import type { PropertyPage } from "./types";

export const propertiesApi = {
  list: (params?: QueryParams) =>
    apiClient.get<PropertyPage>("/properties", { params, skipAuth: true }),
};
