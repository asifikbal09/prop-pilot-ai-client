"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { leadsApi } from "./api";
import type { LeadInquiryPayload } from "./types";

export const leadKeys = {
  all: ["leads"] as const,
  mine: () => [...leadKeys.all, "me"] as const,
  myMatches: (leadId: string) =>
    [...leadKeys.all, "me", leadId, "matches"] as const,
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
