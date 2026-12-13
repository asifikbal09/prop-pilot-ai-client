"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FiMessageSquare, FiPlus, FiSend, FiTrash2 } from "react-icons/fi";
import { Button, buttonVariants } from "@/components/ui/button";
import { useCurrentUser } from "@/features/auth/hooks";
import { cn } from "@/lib/utils";
import {
  useChatSession,
  useChatSessions,
  useDeleteChatSession,
  useSendChatMessage,
} from "../hooks";
import type { ChatMessageInput } from "../types";

interface DisplayMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  toolCalls?: string[];
}

const STARTER_PROMPTS = [
  "Show 3-bedroom apartments in Dhanmondi under 2.5 crore BDT",
  "Explain DBH home loan EMI and RAJUK approval requirements",
  "Compare ready flats in Bashundhara R/A and Uttara for families",
  "Gulshan-2 e 4 bedroom lakeview flat ache ki?",
] as const;

export function AdvisorWorkspace() {
  const { data: user } = useCurrentUser();
  const isSignedIn = Boolean(user);

  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const [localMessages, setLocalMessages] = useState<DisplayMessage[]>([]);
  const [draft, setDraft] = useState("");
  const endRef = useRef<HTMLDivElement | null>(null);

  const sessionsQuery = useChatSessions(isSignedIn);
  const sessionDetailQuery = useChatSession(activeSessionId, isSignedIn);
  const sendMutation = useSendChatMessage();
  const deleteMutation = useDeleteChatSession();

  const serverMessages: DisplayMessage[] =
    isSignedIn && activeSessionId && sessionDetailQuery.data
      ? sessionDetailQuery.data.messages.map((m) => ({
          id: m.id,
          role: m.role === "assistant" ? "assistant" : "user",
          content: m.content,
          toolCalls: m.tool_calls,
        }))
      : [];

  const messages =
    isSignedIn && activeSessionId && serverMessages.length > 0
      ? serverMessages
      : localMessages;

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages.length, sendMutation.isPending]);

  const startNewChat = () => {
    setActiveSessionId(null);
    setLocalMessages([]);
    setDraft("");
  };

  const selectSession = (sessionId: string) => {
    setActiveSessionId(sessionId);
    setLocalMessages([]);
  };

  const handleDeleteSession = (sessionId: string) => {
    deleteMutation.mutate(sessionId, {
      onSuccess: () => {
        if (activeSessionId === sessionId) {
          startNewChat();
        }
      },
    });
  };

  const sendPrompt = (text: string) => {
    const content = text.trim();
    if (!content || sendMutation.isPending) return;

    const history: ChatMessageInput[] = !isSignedIn
      ? messages.slice(-16).map((m) => ({ role: m.role, content: m.content }))
      : [];

    const optimisticId = `local-${messages.length + 1}`;
    setLocalMessages((prev) => [
      ...(isSignedIn && activeSessionId ? serverMessages : prev),
      { id: optimisticId, role: "user", content },
    ]);
    setDraft("");

    sendMutation.mutate(
      {
        content,
        session_id: isSignedIn ? activeSessionId : undefined,
        history,
      },
      {
        onSuccess: (res) => {
          if (isSignedIn) {
            setActiveSessionId(res.session_id);
          }
          setLocalMessages((prev) => [
            ...prev,
            {
              id: `reply-${res.session_id}-${prev.length}`,
              role: "assistant",
              content: res.reply,
              toolCalls: res.tool_calls,
            },
          ]);
        },
      },
    );
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    sendPrompt(draft);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendPrompt(draft);
    }
  };

  return (
    <main
      id="main-content"
      className="mx-auto grid w-full max-w-7xl flex-1 lg:grid-cols-[272px_1fr]"
    >
      {/* Sessions sidebar */}
      <aside className="flex flex-col border-b border-border bg-card/60 p-4 lg:border-b-0 lg:border-r">
        <div className="flex items-center justify-between gap-2 pb-4">
          <p className="text-sm font-medium text-foreground">Conversations</p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={startNewChat}
            className="h-8 gap-1.5"
          >
            <FiPlus className="size-3.5" />
            <span>New</span>
          </Button>
        </div>

        {!isSignedIn ? (
          <div className="space-y-3 rounded-lg border border-border bg-background p-4 text-xs">
            <p className="font-medium text-foreground">Guest session</p>
            <p className="leading-relaxed text-muted-foreground">
              You can ask questions right away. Sign in to save conversation
              history across visits.
            </p>
            <Link
              href="/login?next=/advisor"
              className={cn(buttonVariants({ variant: "outline", size: "sm" }), "w-full")}
            >
              Sign in to save history
            </Link>
          </div>
        ) : sessionsQuery.isPending ? (
          <div className="space-y-2">
            <div className="h-9 rounded-md bg-muted" />
            <div className="h-9 rounded-md bg-muted" />
            <div className="h-9 rounded-md bg-muted" />
          </div>
        ) : (sessionsQuery.data?.length ?? 0) === 0 ? (
          <p className="px-1 py-4 text-xs text-muted-foreground">
            Saved conversations will appear here after your first message.
          </p>
        ) : (
          <ul className="flex flex-row gap-1.5 overflow-x-auto pb-1 lg:flex-col lg:overflow-x-visible">
            {sessionsQuery.data?.map((session) => {
              const active = session.id === activeSessionId;
              return (
                <li key={session.id} className="group flex shrink-0 items-center gap-1 lg:w-full">
                  <button
                    type="button"
                    onClick={() => selectSession(session.id)}
                    className={cn(
                      "flex h-9 min-w-0 flex-1 items-center gap-2 rounded-md px-2.5 text-left text-sm transition-colors",
                      active
                        ? "bg-secondary font-medium text-foreground"
                        : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                    )}
                  >
                    <FiMessageSquare className="size-3.5 shrink-0" />
                    <span className="truncate">{session.title || "Untitled"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteSession(session.id)}
                    aria-label={`Delete conversation ${session.title}`}
                    className="flex size-8 shrink-0 items-center justify-center rounded-md text-muted-foreground opacity-60 transition-colors hover:bg-destructive/10 hover:text-destructive hover:opacity-100"
                  >
                    <FiTrash2 className="size-3.5" />
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </aside>

      {/* Main conversation column */}
      <section className="flex min-h-[72svh] flex-col">
        <div className="border-b border-border px-6 py-5 lg:px-10">
          <h1 className="font-heading text-3xl font-normal tracking-tight text-foreground">
            Property advisor
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Ask in English, Bangla, or Banglish for live BDT listings, property
            comparisons, and Bangladesh home-loan rules.
          </p>
        </div>

        {/* Message stream */}
        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-8 lg:px-10">
          {messages.length === 0 ? (
            <div className="mx-auto max-w-2xl space-y-6 py-6">
              <div className="space-y-2">
                <div className="h-px w-10 bg-gold" />
                <p className="font-heading text-2xl font-normal text-foreground">
                  Start with a question about Dhaka, Chattogram, or Sylhet
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {STARTER_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendPrompt(prompt)}
                    className="rounded-xl border border-border bg-card p-4 text-left text-sm leading-snug text-foreground transition-colors hover:border-gold/60 hover:bg-secondary/40"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="mx-auto max-w-3xl space-y-5">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    "flex flex-col gap-1.5",
                    msg.role === "user" ? "items-end" : "items-start",
                  )}
                >
                  <div
                    className={cn(
                      "max-w-[85%] rounded-xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap",
                      msg.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "border border-border bg-card text-foreground",
                    )}
                  >
                    {msg.content}
                  </div>
                  {msg.toolCalls && msg.toolCalls.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 px-1">
                      <span className="font-mono text-[11px] text-muted-foreground">
                        Tools:
                      </span>
                      {msg.toolCalls.map((tool, i) => (
                        <span
                          key={`${tool}-${i}`}
                          className="rounded bg-muted px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {sendMutation.isPending && (
                <div className="flex items-start">
                  <div className="rounded-xl border border-border bg-card px-4 py-3 text-sm text-muted-foreground">
                    Checking live listings and policy records...
                  </div>
                </div>
              )}
            </div>
          )}
          <div ref={endRef} />
        </div>

        {/* Composer */}
        <form
          onSubmit={handleSubmit}
          className="border-t border-border bg-background px-6 py-4 lg:px-10"
        >
          <div className="mx-auto flex max-w-3xl items-end gap-3">
            <textarea
              rows={2}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about apartments, BDT budgets, RAJUK approval, or EMI..."
              aria-label="Message PropPilot advisor"
              enterKeyHint="send"
              className="max-h-36 min-h-[44px] flex-1 resize-none rounded-lg border border-input bg-card px-3.5 py-2.5 text-sm text-foreground outline-none transition-[border-color,box-shadow] placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            />
            <Button
              type="submit"
              disabled={!draft.trim() || sendMutation.isPending}
              className="h-11 gap-2 px-5"
            >
              <FiSend className="size-4" />
              <span className="hidden sm:inline">Send</span>
            </Button>
          </div>
        </form>
      </section>
    </main>
  );
}
