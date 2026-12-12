"use client";

import { useQuery } from "@tanstack/react-query";
import type { QueryParams } from "@/lib/api/client";
import { propertiesApi } from "./api";

export const propertyKeys = {
  all: ["properties"] as const,
  list: (params?: QueryParams) => [...propertyKeys.all, "list", params] as const,
};

export function useProperties(params?: QueryParams) {
  return useQuery({
    queryKey: propertyKeys.list(params),
    queryFn: () => propertiesApi.list(params),
  });
}
