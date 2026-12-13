import { apiClient } from "@/lib/api/client";
import type {
  IngestResult,
  KnowledgeChunk,
  KnowledgeChunkCreatePayload,
  KnowledgeChunkPage,
  KnowledgeSearchHit,
  KnowledgeSearchParams,
  KnowledgeSource,
} from "./types";

export const knowledgeApi = {
  search: (params: KnowledgeSearchParams) =>
    apiClient.get<KnowledgeSearchHit[]>("/knowledge/search", {
      params: { ...params },
      skipAuth: true,
    }),

  list: (params?: {
    source?: KnowledgeSource;
    page?: number;
    page_size?: number;
  }) =>
    apiClient.get<KnowledgeChunkPage>("/knowledge", {
      params,
      skipAuth: true,
    }),

  ingest: () => apiClient.post<IngestResult>("/knowledge/ingest"),

  createChunk: (payload: KnowledgeChunkCreatePayload) =>
    apiClient.post<KnowledgeChunk>("/knowledge", payload),

  deleteChunk: (chunkId: string) =>
    apiClient.delete<void>(`/knowledge/${encodeURIComponent(chunkId)}`),
};
