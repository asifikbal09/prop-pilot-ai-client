"use client";

import { useQuery } from "@tanstack/react-query";
import { propertiesApi } from "./api";
import type { PropertyFilters } from "./types";

export const propertyKeys = {
  all: ["properties"] as const,
  list: (filters?: PropertyFilters) =>
    [...propertyKeys.all, "list", filters ?? {}] as const,
  detail: (slug: string) => [...propertyKeys.all, "detail", slug] as const,
};

export function useProperties(filters?: PropertyFilters) {
  return useQuery({
    queryKey: propertyKeys.list(filters),
    queryFn: () => propertiesApi.list(filters),
  });
}

export function useProperty(slug: string) {
  return useQuery({
    queryKey: propertyKeys.detail(slug),
    queryFn: () => propertiesApi.getBySlug(slug),
    enabled: Boolean(slug),
  });
}
