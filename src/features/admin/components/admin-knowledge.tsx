"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { FiRefreshCw, FiTrash2 } from "react-icons/fi";
import { z } from "zod";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  useCreateKnowledgeChunk,
  useDeleteKnowledgeChunk,
  useIngestKnowledge,
  useKnowledgeChunks,
} from "@/features/knowledge/hooks";
import type {
  IngestResult,
  KnowledgeSource,
} from "@/features/knowledge/types";
import {
  ADMIN_SELECT_CLASS,
  ADMIN_TEXTAREA_CLASS,
  AdminErrorBanner,
  AdminPagination,
} from "./admin-shared";

const PAGE_SIZE = 20;

const chunkFormSchema = z.object({
  source: z.enum(["policy", "property"]),
  title: z
    .string()
    .trim()
    .min(2, "Title must be at least 2 characters")
    .max(255, "Title must be at most 255 characters"),
  content: z
    .string()
    .trim()
    .min(10, "Content must be at least 10 characters")
    .max(10000, "Content must be at most 10,000 characters"),
});

type ChunkFormValues = z.infer<typeof chunkFormSchema>;

export function AdminKnowledge() {
  const [sourceFilter, setSourceFilter] = useState<KnowledgeSource | "">("");
  const [page, setPage] = useState(1);
  const [lastIngest, setLastIngest] = useState<IngestResult | null>(null);

  const chunksQuery = useKnowledgeChunks(sourceFilter || undefined, page);
  const ingestMutation = useIngestKnowledge();
  const createMutation = useCreateKnowledgeChunk();
  const deleteMutation = useDeleteKnowledgeChunk();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ChunkFormValues>({
    resolver: zodResolver(chunkFormSchema),
    defaultValues: {
      source: "policy",
      title: "",
      content: "",
    },
  });

  const handleIngest = () => {
    ingestMutation.mutate(undefined, {
      onSuccess: (res) => setLastIngest(res),
    });
  };

  const onSubmitChunk = (values: ChunkFormValues) => {
    createMutation.mutate(values, {
      onSuccess: () => reset(),
    });
  };

  const handleDeleteChunk = (id: string, title: string) => {
    if (!window.confirm(`Delete knowledge chunk "${title}"?`)) return;
    deleteMutation.mutate(id);
  };

  const chunks = chunksQuery.data?.items ?? [];
  const total = chunksQuery.data?.total ?? 0;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
        <div className="space-y-1">
          <h1 className="font-heading text-3xl font-normal tracking-tight text-foreground sm:text-4xl">
            Knowledge
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage pgvector RAG chunks for policies and properties. Re-ingestion
            requires the embedding service.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {lastIngest && (
            <span className="text-xs tabular-nums text-muted-foreground">
              Policies {lastIngest.policies} · Properties{" "}
              {lastIngest.properties} · Total {lastIngest.total}
            </span>
          )}
          <Button
            type="button"
            onClick={handleIngest}
            disabled={ingestMutation.isPending}
            className="gap-1.5"
          >
            <FiRefreshCw className="size-4" />
            <span>
              {ingestMutation.isPending
                ? "Ingesting..."
                : "Re-ingest knowledge base"}
            </span>
          </Button>
        </div>
      </div>

      {/* Add chunk form */}
      <section
        aria-label="Add knowledge chunk"
        className="rounded-xl border border-border bg-card p-6"
      >
        <h2 className="mb-4 text-base font-medium text-foreground">
          Add chunk
        </h2>
        <form
          onSubmit={handleSubmit(onSubmitChunk)}
          className="space-y-4"
          noValidate
        >
          <div className="grid gap-4 sm:grid-cols-12">
            <div className="space-y-1.5 sm:col-span-3">
              <Label htmlFor="chunk-source">Source</Label>
              <select
                id="chunk-source"
                className={ADMIN_SELECT_CLASS}
                {...register("source")}
              >
                <option value="policy">Policy</option>
                <option value="property">Property</option>
              </select>
            </div>

            <div className="space-y-1.5 sm:col-span-9">
              <Label htmlFor="chunk-title">Title</Label>
              <Input
                id="chunk-title"
                placeholder="RAJUK Building Approval Guidelines"
                aria-invalid={Boolean(errors.title)}
                {...register("title")}
              />
              {errors.title && (
                <p className="text-xs text-destructive">
                  {errors.title.message}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="chunk-content">Content</Label>
            <textarea
              id="chunk-content"
              rows={4}
              className={ADMIN_TEXTAREA_CLASS}
              placeholder="Write or paste the policy or property reference text..."
              aria-invalid={Boolean(errors.content)}
              {...register("content")}
            />
            {errors.content && (
              <p className="text-xs text-destructive">
                {errors.content.message}
              </p>
            )}
          </div>

          <Button type="submit" disabled={createMutation.isPending}>
            {createMutation.isPending ? "Adding..." : "Add chunk"}
          </Button>
        </form>
      </section>

      {/* Chunk directory */}
      <section aria-label="Knowledge chunks" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-medium text-foreground">
            Stored chunks{" "}
            <span className="tabular-nums text-muted-foreground">
              ({total})
            </span>
          </p>

          <div className="w-44">
            <select
              aria-label="Filter chunks by source"
              value={sourceFilter}
              onChange={(e) => {
                setSourceFilter(e.target.value as KnowledgeSource | "");
                setPage(1);
              }}
              className={ADMIN_SELECT_CLASS}
            >
              <option value="">All sources</option>
              <option value="policy">Policy</option>
              <option value="property">Property</option>
            </select>
          </div>
        </div>

        {chunksQuery.isPending ? (
          <div className="space-y-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-20 rounded-lg bg-muted" />
            ))}
          </div>
        ) : chunksQuery.isError ? (
          <AdminErrorBanner
            message={
              chunksQuery.error.message || "Unable to fetch knowledge chunks"
            }
            onRetry={() => chunksQuery.refetch()}
          />
        ) : chunks.length === 0 ? (
          <div className="rounded-xl border border-border bg-card p-10 text-center">
            <p className="text-sm font-medium text-foreground">
              No knowledge chunks found
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Add a chunk above or run a full re-ingestion.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="divide-y divide-border rounded-xl border border-border bg-card">
              {chunks.map((chunk) => (
                <article
                  key={chunk.id}
                  className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-start"
                >
                  <div className="min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-medium text-foreground">
                        {chunk.title}
                      </h3>
                      <Badge variant="outline" className="capitalize">
                        {chunk.source}
                      </Badge>
                    </div>
                    <p className="line-clamp-3 max-w-[75ch] text-xs leading-relaxed text-muted-foreground">
                      {chunk.content}
                    </p>
                  </div>

                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    disabled={deleteMutation.isPending}
                    onClick={() => handleDeleteChunk(chunk.id, chunk.title)}
                    aria-label={`Delete ${chunk.title}`}
                    className="h-8 shrink-0 gap-1 px-2.5 text-destructive hover:bg-destructive/10 hover:text-destructive"
                  >
                    <FiTrash2 className="size-3.5" />
                    <span>Delete</span>
                  </Button>
                </article>
              ))}
            </div>

            <AdminPagination
              page={page}
              total={total}
              pageSize={PAGE_SIZE}
              onPageChange={setPage}
            />
          </div>
        )}
      </section>
    </div>
  );
}
