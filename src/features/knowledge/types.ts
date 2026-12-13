export type KnowledgeSource = "policy" | "property";
export type SearchMode = "hybrid" | "keyword" | "semantic";

export interface KnowledgeChunk {
  id: string;
  source: string;
  title: string;
  content: string;
  created_at: string;
  updated_at: string;
}

export interface KnowledgeChunkCreatePayload {
  source: KnowledgeSource;
  title: string;
  content: string;
}

export interface KnowledgeChunkPage {
  items: KnowledgeChunk[];
  total: number;
  page: number;
  page_size: number;
}

export interface KnowledgeSearchHit {
  source: string;
  title: string;
  content: string;
  score: number;
}

export interface KnowledgeSearchParams {
  q: string;
  mode?: SearchMode;
  source?: KnowledgeSource;
  limit?: number;
}

export interface IngestResult {
  policies: number;
  properties: number;
  total: number;
}
