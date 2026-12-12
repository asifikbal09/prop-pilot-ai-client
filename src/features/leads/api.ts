import { apiClient } from "@/lib/api/client";
import type { Lead, LeadInquiryPayload, LeadMatchesResponse } from "./types";

export const leadsApi = {
  submitInquiry: (payload: LeadInquiryPayload) =>
    apiClient.post<Lead>("/leads/inquiry", payload),

  listMyLeads: () => apiClient.get<Lead[]>("/leads/me"),

  getMyLeadMatches: (leadId: string, limit = 5) =>
    apiClient.get<LeadMatchesResponse>(
      `/leads/me/${encodeURIComponent(leadId)}/matches`,
      { params: { limit } },
    ),
};
