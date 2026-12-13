"use client";

import { useQuery } from "@tanstack/react-query";
import { knowledgeApi } from "./api";
import type { KnowledgeSearchParams, KnowledgeSource } from "./types";

export const knowledgeKeys = {
  all: ["knowledge"] as const,
  search: (params: KnowledgeSearchParams) =>
    [...knowledgeKeys.all, "search", params] as const,
  list: (source?: KnowledgeSource) =>
    [...knowledgeKeys.all, "list", source ?? "all"] as const,
};

export function useKnowledgeSearch(params: KnowledgeSearchParams) {
  const trimmed = params.q.trim();
  return useQuery({
    queryKey: knowledgeKeys.search({ ...params, q: trimmed }),
    queryFn: () => knowledgeApi.search({ ...params, q: trimmed }),
    enabled: trimmed.length >= 2,
  });
}

export function useKnowledgeChunks(source?: KnowledgeSource) {
  return useQuery({
    queryKey: knowledgeKeys.list(source),
    queryFn: () => knowledgeApi.list({ source, page: 1, page_size: 20 }),
  });
}
