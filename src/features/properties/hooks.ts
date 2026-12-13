"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { propertiesApi } from "./api";
import type {
  PropertyCreatePayload,
  PropertyFilters,
  PropertyUpdatePayload,
} from "./types";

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

export function useCreateProperty() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: PropertyCreatePayload) => propertiesApi.create(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: propertyKeys.all });
      toast.success("Property created");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Could not create property");
    },
  });
}

export function useUpdateProperty() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      slug,
      payload,
    }: {
      slug: string;
      payload: PropertyUpdatePayload;
    }) => propertiesApi.update(slug, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: propertyKeys.all });
      toast.success("Property updated");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Could not update property");
    },
  });
}

export function useArchiveProperty() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (slug: string) => propertiesApi.archive(slug),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: propertyKeys.all });
      toast.success("Property archived");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Could not archive property");
    },
  });
}
