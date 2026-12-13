"use client";

import { useState } from "react";
import { FiCheck, FiSend, FiX } from "react-icons/fi";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  useCancelFollowUp,
  useFollowUps,
  useProcessDueFollowUps,
  useSendFollowUp,
  useUpdateFollowUp,
} from "@/features/followups/hooks";
import type {
  DispatchResult,
  FollowUpChannel,
  FollowUpStatus,
} from "@/features/followups/types";
import { formatDateTime } from "@/lib/format/date";
import {
  ADMIN_SELECT_CLASS,
  AdminErrorBanner,
  AdminPagination,
} from "./admin-shared";

const PAGE_SIZE = 20;

export function AdminFollowups() {
  const [status, setStatus] = useState<FollowUpStatus | "">("");
  const [channel, setChannel] = useState<FollowUpChannel | "">("");
  const [dueOnly, setDueOnly] = useState(false);
  const [page, setPage] = useState(1);
  const [lastDispatch, setLastDispatch] = useState<DispatchResult | null>(null);

  const query = useFollowUps({
    status: status || undefined,
    channel: channel || undefined,
    due_only: dueOnly,
    page,
    page_size: PAGE_SIZE,
  });

  const processDueMutation = useProcessDueFollowUps();
  const sendMutation = useSendFollowUp();
  const updateMutation = useUpdateFollowUp();
  const cancelMutation = useCancelFollowUp();

  const followups = query.data?.items ?? [];
  const total = query.data?.total ?? 0;

  const handleProcessDue = () => {
    processDueMutation.mutate(50, {
      onSuccess: (res) => setLastDispatch(res),
    });
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
        <div className="space-y-1">
          <h1 className="font-heading text-3xl font-normal tracking-tight text-foreground sm:text-4xl">
            Follow-ups
          </h1>
          <p className="text-sm text-muted-foreground">
            Monitor scheduled buyer outreach and dispatch due SMTP messages.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {lastDispatch && (
            <span className="text-xs tabular-nums text-muted-foreground">
              Processed {lastDispatch.processed} · Sent {lastDispatch.sent} ·
              Failed {lastDispatch.failed}
            </span>
          )}
          <Button
            type="button"
            onClick={handleProcessDue}
            disabled={processDueMutation.isPending}
            className="gap-1.5"
          >
            <FiSend className="size-4" />
            <span>
              {processDueMutation.isPending
                ? "Processing..."
                : "Process due follow-ups"}
            </span>
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="w-44">
          <select
            aria-label="Filter by status"
            value={status}
            onChange={(e) => {
              setStatus(e.target.value as FollowUpStatus | "");
              setPage(1);
            }}
            className={ADMIN_SELECT_CLASS}
          >
            <option value="">All statuses</option>
            <option value="pending">Pending</option>
            <option value="sent">Sent</option>
            <option value="completed">Completed</option>
            <option value="failed">Failed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>

        <div className="w-44">
          <select
            aria-label="Filter by channel"
            value={channel}
            onChange={(e) => {
              setChannel(e.target.value as FollowUpChannel | "");
              setPage(1);
            }}
            className={ADMIN_SELECT_CLASS}
          >
            <option value="">All channels</option>
            <option value="email">Email</option>
            <option value="phone">Phone</option>
            <option value="whatsapp">WhatsApp</option>
            <option value="site_visit">Site visit</option>
          </select>
        </div>

        <label className="flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-input bg-background px-3 text-sm text-foreground">
          <input
            type="checkbox"
            checked={dueOnly}
            onChange={(e) => {
              setDueOnly(e.target.checked);
              setPage(1);
            }}
            className="size-4 accent-primary"
          />
          <span>Due only</span>
        </label>
      </div>

      {query.isPending ? (
        <div className="space-y-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-14 rounded-lg bg-muted" />
          ))}
        </div>
      ) : query.isError ? (
        <AdminErrorBanner
          message={query.error.message || "Unable to fetch follow-ups"}
          onRetry={() => query.refetch()}
        />
      ) : followups.length === 0 ? (
        <div className="rounded-xl border border-border bg-card p-10 text-center">
          <p className="text-sm font-medium text-foreground">
            No follow-ups match these filters
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Hot-tier buyer inquiries and manual schedules appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="overflow-x-auto rounded-xl border border-border bg-card">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border text-xs text-muted-foreground">
                  <th className="px-4 py-3 font-medium">Subject</th>
                  <th className="px-4 py-3 font-medium">Channel</th>
                  <th className="px-4 py-3 font-medium">Trigger</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Scheduled</th>
                  <th className="px-4 py-3 font-medium">Sent</th>
                  <th className="px-4 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {followups.map((item) => {
                  const canAct =
                    item.status === "pending" || item.status === "failed";
                  return (
                    <tr
                      key={item.id}
                      className="transition-colors hover:bg-muted/30"
                    >
                      <td className="max-w-xs px-4 py-3">
                        <p className="truncate font-medium text-foreground">
                          {item.subject || "Follow-up"}
                        </p>
                        {item.last_error && (
                          <p
                            className="truncate text-xs text-muted-foreground"
                            title={item.last_error}
                          >
                            {item.last_error}
                          </p>
                        )}
                      </td>
                      <td className="px-4 py-3 capitalize text-muted-foreground">
                        {item.channel.replace("_", " ")}
                      </td>
                      <td className="px-4 py-3 capitalize text-muted-foreground">
                        {item.trigger.replace("_", " ")}
                      </td>
                      <td className="px-4 py-3">
                        <Badge variant="outline" className="capitalize">
                          {item.status}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 text-xs tabular-nums text-muted-foreground">
                        {formatDateTime(item.scheduled_at)}
                      </td>
                      <td className="px-4 py-3 text-xs tabular-nums text-muted-foreground">
                        {item.sent_at ? formatDateTime(item.sent_at) : "—"}
                      </td>
                      <td className="px-4 py-3">
                        {canAct ? (
                          <div className="flex items-center justify-end gap-1.5">
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              disabled={sendMutation.isPending}
                              onClick={() => sendMutation.mutate(item.id)}
                              className="h-8 gap-1 px-2.5"
                            >
                              <FiSend className="size-3.5" />
                              <span>Send now</span>
                            </Button>
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              disabled={updateMutation.isPending}
                              onClick={() =>
                                updateMutation.mutate({
                                  followupId: item.id,
                                  payload: { status: "completed" },
                                })
                              }
                              className="h-8 gap-1 px-2.5"
                            >
                              <FiCheck className="size-3.5" />
                              <span>Mark completed</span>
                            </Button>
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              disabled={cancelMutation.isPending}
                              onClick={() => cancelMutation.mutate(item.id)}
                              className="h-8 gap-1 px-2.5 text-destructive hover:bg-destructive/10 hover:text-destructive"
                            >
                              <FiX className="size-3.5" />
                              <span>Cancel</span>
                            </Button>
                          </div>
                        ) : (
                          <p className="text-right text-xs text-muted-foreground">
                            —
                          </p>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <AdminPagination
            page={page}
            total={total}
            pageSize={PAGE_SIZE}
            onPageChange={setPage}
          />
        </div>
      )}
    </div>
  );
}
