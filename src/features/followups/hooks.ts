"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { followupsApi } from "./api";
import type {
  FollowUpCreatePayload,
  FollowUpFilters,
  FollowUpUpdatePayload,
} from "./types";

export const followupKeys = {
  all: ["followups"] as const,
  list: (filters?: FollowUpFilters) =>
    [...followupKeys.all, "list", filters ?? {}] as const,
};

export function useFollowUps(filters?: FollowUpFilters) {
  return useQuery({
    queryKey: followupKeys.list(filters),
    queryFn: () => followupsApi.list(filters),
  });
}

export function useCreateFollowUp() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: FollowUpCreatePayload) => followupsApi.create(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: followupKeys.all });
      toast.success("Follow-up scheduled");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Could not schedule follow-up");
    },
  });
}

export function useUpdateFollowUp() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      followupId,
      payload,
    }: {
      followupId: string;
      payload: FollowUpUpdatePayload;
    }) => followupsApi.update(followupId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: followupKeys.all });
      toast.success("Follow-up updated");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Could not update follow-up");
    },
  });
}

export function useCancelFollowUp() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (followupId: string) => followupsApi.cancel(followupId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: followupKeys.all });
      toast.success("Follow-up cancelled");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Could not cancel follow-up");
    },
  });
}

export function useSendFollowUp() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (followupId: string) => followupsApi.sendNow(followupId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: followupKeys.all });
      toast.success("Follow-up sent");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Could not send follow-up");
    },
  });
}

export function useProcessDueFollowUps() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (limit?: number) => followupsApi.processDue(limit),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: followupKeys.all });
      toast.success(
        `Processed ${res.processed} · Sent ${res.sent} · Failed ${res.failed}`,
      );
    },
    onError: (error: Error) => {
      toast.error(error.message || "Could not process due follow-ups");
    },
  });
}
