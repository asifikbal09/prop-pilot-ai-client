"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { leadsApi } from "./api";
import type {
  LeadFilters,
  LeadInquiryPayload,
  LeadUpdatePayload,
} from "./types";

export const leadKeys = {
  all: ["leads"] as const,
  mine: () => [...leadKeys.all, "me"] as const,
  myMatches: (leadId: string) =>
    [...leadKeys.all, "me", leadId, "matches"] as const,
  admin: (filters?: LeadFilters) =>
    [...leadKeys.all, "admin", filters ?? {}] as const,
  adminMatches: (leadId: string) =>
    [...leadKeys.all, "admin", leadId, "matches"] as const,
};

export function useMyLeads(enabled = true) {
  return useQuery({
    queryKey: leadKeys.mine(),
    queryFn: leadsApi.listMyLeads,
    enabled,
  });
}

export function useMyLeadMatches(leadId: string | null) {
  return useQuery({
    queryKey: leadKeys.myMatches(leadId ?? ""),
    queryFn: () => leadsApi.getMyLeadMatches(leadId ?? ""),
    enabled: Boolean(leadId),
  });
}

export function useSubmitInquiry() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: LeadInquiryPayload) => leadsApi.submitInquiry(payload),
    onSuccess: (lead) => {
      queryClient.invalidateQueries({ queryKey: leadKeys.mine() });
      toast.success("Inquiry submitted", {
        description:
          lead.tier === "hot"
            ? "Marked high priority — an advisor follow-up has been scheduled."
            : "Your preferences are saved and matched to available residences.",
      });
    },
    onError: (error: Error) => {
      toast.error(error.message || "Could not submit inquiry");
    },
  });
}

export function useAdminLeads(filters?: LeadFilters) {
  return useQuery({
    queryKey: leadKeys.admin(filters),
    queryFn: () => leadsApi.list(filters),
  });
}

export function useLeadMatches(leadId: string | null) {
  return useQuery({
    queryKey: leadKeys.adminMatches(leadId ?? ""),
    queryFn: () => leadsApi.getMatches(leadId ?? ""),
    enabled: Boolean(leadId),
  });
}

export function useUpdateLead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      leadId,
      payload,
    }: {
      leadId: string;
      payload: LeadUpdatePayload;
    }) => leadsApi.update(leadId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: leadKeys.all });
      toast.success("Lead updated");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Could not update lead");
    },
  });
}

export function useArchiveLead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (leadId: string) => leadsApi.archive(leadId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: leadKeys.all });
      toast.success("Lead archived");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Could not archive lead");
    },
  });
}
