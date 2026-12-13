"use client";

import { useState } from "react";
import Link from "next/link";
import { FiRefreshCw, FiSearch } from "react-icons/fi";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useKnowledgeChunks, useKnowledgeSearch } from "../hooks";
import type { KnowledgeSource, SearchMode } from "../types";

const MODES: Array<{ value: SearchMode; label: string }> = [
  { value: "hybrid", label: "Hybrid" },
  { value: "semantic", label: "Semantic" },
  { value: "keyword", label: "Keyword" },
];

const QUICK_TOPICS = [
  "home loan EMI Bangladesh",
  "RAJUK approval",
  "flat registration cost",
  "booking money refund",
] as const;

export function KnowledgeExplorer() {
  const [input, setInput] = useState("");
  const [queryText, setQueryText] = useState("");
  const [mode, setMode] = useState<SearchMode>("hybrid");
  const [source, setSource] = useState<KnowledgeSource | "">("");

  const isSearching = queryText.trim().length >= 2;

  const searchQuery = useKnowledgeSearch({
    q: queryText,
    mode,
    source: source || undefined,
    limit: 6,
  });

  const chunksQuery = useKnowledgeChunks(source || "policy");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setQueryText(input.trim());
  };

  const runTopic = (topic: string) => {
    setInput(topic);
    setQueryText(topic);
  };

  return (
    <main
      id="main-content"
      className="mx-auto max-w-5xl px-6 py-12 lg:px-10 lg:py-16"
    >
      <div className="mb-10 flex flex-col justify-between gap-4 border-b border-border pb-8 sm:flex-row sm:items-end">
        <div className="space-y-3">
          <div className="h-px w-10 bg-gold" />
          <h1 className="font-heading text-4xl font-normal tracking-[-0.02em] text-foreground sm:text-5xl">
            Property guides
          </h1>
          <p className="max-w-xl text-sm text-muted-foreground">
            Search verified Bangladesh real estate policies, RAJUK regulations,
            registration charges, and home-loan EMI documentation.
          </p>
        </div>

        <Link
          href="/advisor"
          className={buttonVariants({ variant: "outline", size: "sm" })}
        >
          Ask AI advisor
        </Link>
      </div>

      {/* Search & mode controls */}
      <section
        aria-label="Search property guides"
        className="mb-10 space-y-4 rounded-xl border border-border bg-card p-5"
      >
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-3 sm:flex-row"
        >
          <div className="relative flex-1">
            <FiSearch
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden
            />
            <Input
              type="search"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Search RAJUK rules, DBH home loans, registration fees..."
              aria-label="Search knowledge base"
              enterKeyHint="search"
              className="h-9 pl-9"
            />
          </div>
          <Button type="submit" className="h-9 px-5">
            Search
          </Button>
          {isSearching && (
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setInput("");
                setQueryText("");
              }}
              className="h-9"
            >
              Reset
            </Button>
          )}
        </form>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-muted-foreground">Search mode:</span>
            {MODES.map((m) => (
              <button
                key={m.value}
                type="button"
                aria-pressed={mode === m.value}
                onClick={() => setMode(m.value)}
                className={cn(
                  "h-8 rounded-md px-3 text-xs transition-colors",
                  mode === m.value
                    ? "bg-primary text-primary-foreground"
                    : "border border-border text-muted-foreground hover:text-foreground",
                )}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-muted-foreground">Source:</span>
            {(
              [
                { value: "", label: "All" },
                { value: "policy", label: "Policy" },
                { value: "property", label: "Property" },
              ] as const
            ).map((item) => (
              <button
                key={item.label}
                type="button"
                aria-pressed={source === item.value}
                onClick={() => setSource(item.value)}
                className={cn(
                  "h-8 rounded-md px-3 text-xs transition-colors",
                  source === item.value
                    ? "bg-secondary font-medium text-foreground"
                    : "border border-border text-muted-foreground hover:text-foreground",
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-xs text-muted-foreground">Common topics:</span>
          {QUICK_TOPICS.map((topic) => (
            <button
              key={topic}
              type="button"
              onClick={() => runTopic(topic)}
              className="rounded-md bg-muted px-2.5 py-1 text-xs text-foreground transition-colors hover:bg-secondary"
            >
              {topic}
            </button>
          ))}
        </div>
      </section>

      {/* Search results or default policy directory */}
      {isSearching ? (
        searchQuery.isPending ? (
          <div className="space-y-4">
            <div className="h-28 rounded-xl bg-muted" />
            <div className="h-28 rounded-xl bg-muted" />
          </div>
        ) : searchQuery.isError ? (
          <div className="flex items-center justify-between gap-4 rounded-xl border border-border bg-card p-6">
            <p className="text-sm text-destructive">
              {searchQuery.error.message || "Search failed"}
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => searchQuery.refetch()}
              className="gap-1.5"
            >
              <FiRefreshCw className="size-3.5" />
              Retry
            </Button>
          </div>
        ) : (searchQuery.data?.length ?? 0) === 0 ? (
          <div className="rounded-xl border border-border bg-card p-10 text-center">
            <p className="font-heading text-2xl font-normal text-foreground">
              No matching records for &ldquo;{queryText}&rdquo;
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Try a different keyword or switch search mode to Hybrid.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-xs tabular-nums text-muted-foreground">
              {searchQuery.data.length} relevant results ({mode} search)
            </p>
            {searchQuery.data.map((hit, idx) => (
              <article
                key={`${hit.title}-${idx}`}
                className="space-y-2.5 rounded-xl border border-border bg-card p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-heading text-2xl font-normal text-foreground">
                    {hit.title}
                  </h2>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="capitalize">
                      {hit.source}
                    </Badge>
                    <span className="font-mono text-xs tabular-nums text-muted-foreground">
                      {hit.score.toFixed(3)}
                    </span>
                  </div>
                </div>
                <p className="max-w-[75ch] text-sm leading-relaxed whitespace-pre-wrap text-muted-foreground">
                  {hit.content}
                </p>
              </article>
            ))}
          </div>
        )
      ) : chunksQuery.isPending ? (
        <div className="space-y-4">
          <div className="h-28 rounded-xl bg-muted" />
          <div className="h-28 rounded-xl bg-muted" />
        </div>
      ) : chunksQuery.isError ? (
        <div className="rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">
          Could not load policy guides. Verify the FastAPI server is running on
          port 8002.
        </div>
      ) : (chunksQuery.data?.items.length ?? 0) === 0 ? (
        <div className="rounded-xl border border-border bg-card p-10 text-center text-sm text-muted-foreground">
          No knowledge chunks ingested yet.
        </div>
      ) : (
        <div className="divide-y divide-border rounded-xl border border-border bg-card">
          {chunksQuery.data.items.map((chunk) => (
            <article key={chunk.id} className="space-y-2 p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-heading text-2xl font-normal text-foreground">
                  {chunk.title}
                </h2>
                <Badge variant="outline" className="capitalize">
                  {chunk.source}
                </Badge>
              </div>
              <p className="max-w-[75ch] text-sm leading-relaxed whitespace-pre-wrap text-muted-foreground">
                {chunk.content}
              </p>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
