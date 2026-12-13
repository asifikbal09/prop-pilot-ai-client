"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { knowledgeApi } from "./api";
import type {
  KnowledgeChunkCreatePayload,
  KnowledgeSearchParams,
  KnowledgeSource,
} from "./types";

export const knowledgeKeys = {
  all: ["knowledge"] as const,
  search: (params: KnowledgeSearchParams) =>
    [...knowledgeKeys.all, "search", params] as const,
  list: (source?: KnowledgeSource, page = 1) =>
    [...knowledgeKeys.all, "list", source ?? "all", page] as const,
};

export function useKnowledgeSearch(params: KnowledgeSearchParams) {
  const trimmed = params.q.trim();
  return useQuery({
    queryKey: knowledgeKeys.search({ ...params, q: trimmed }),
    queryFn: () => knowledgeApi.search({ ...params, q: trimmed }),
    enabled: trimmed.length >= 2,
  });
}

export function useKnowledgeChunks(source?: KnowledgeSource, page = 1) {
  return useQuery({
    queryKey: knowledgeKeys.list(source, page),
    queryFn: () => knowledgeApi.list({ source, page, page_size: 20 }),
  });
}

export function useIngestKnowledge() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: knowledgeApi.ingest,
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: knowledgeKeys.all });
      toast.success(
        `Ingested ${res.total} chunks (${res.policies} policies, ${res.properties} properties)`,
      );
    },
    onError: (error: Error) => {
      toast.error(error.message || "Could not ingest knowledge base");
    },
  });
}

export function useCreateKnowledgeChunk() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: KnowledgeChunkCreatePayload) =>
      knowledgeApi.createChunk(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: knowledgeKeys.all });
      toast.success("Knowledge chunk added");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Could not add knowledge chunk");
    },
  });
}

export function useDeleteKnowledgeChunk() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (chunkId: string) => knowledgeApi.deleteChunk(chunkId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: knowledgeKeys.all });
      toast.success("Knowledge chunk deleted");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Could not delete knowledge chunk");
    },
  });
}
