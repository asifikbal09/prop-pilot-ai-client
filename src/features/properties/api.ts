import { apiClient, type QueryParams } from "@/lib/api/client";
import type {
  Property,
  PropertyCreatePayload,
  PropertyFilters,
  PropertyPage,
  PropertyUpdatePayload,
} from "./types";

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

  create: (payload: PropertyCreatePayload) =>
    apiClient.post<Property>("/properties", payload),

  update: (slug: string, payload: PropertyUpdatePayload) =>
    apiClient.patch<Property>(
      `/properties/${encodeURIComponent(slug)}`,
      payload,
    ),

  archive: (slug: string) =>
    apiClient.delete<void>(`/properties/${encodeURIComponent(slug)}`),
};
