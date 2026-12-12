import { apiClient, type QueryParams } from "@/lib/api/client";
import type { Property, PropertyFilters, PropertyPage } from "./types";

function toQueryParams(filters?: PropertyFilters): QueryParams | undefined {
  if (!filters) return undefined;
  return { ...filters };
}

export const propertiesApi = {
  list: (filters?: PropertyFilters) =>
    apiClient.get<PropertyPage>("/properties", {
      params: toQueryParams(filters),
      skipAuth: true,
    }),

  getBySlug: (slug: string) =>
    apiClient.get<Property>(`/properties/${encodeURIComponent(slug)}`, {
      skipAuth: true,
    }),
};
