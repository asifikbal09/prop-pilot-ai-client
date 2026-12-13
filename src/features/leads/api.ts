import { apiClient, type QueryParams } from "@/lib/api/client";
import type {
  Lead,
  LeadFilters,
  LeadInquiryPayload,
  LeadMatchesResponse,
  LeadPage,
  LeadUpdatePayload,
} from "./types";

function toQueryParams(filters?: LeadFilters): QueryParams | undefined {
  if (!filters) return undefined;
  return { ...filters };
}

export const leadsApi = {
  submitInquiry: (payload: LeadInquiryPayload) =>
    apiClient.post<Lead>("/leads/inquiry", payload),

  listMyLeads: () => apiClient.get<Lead[]>("/leads/me"),

  getMyLeadMatches: (leadId: string, limit = 5) =>
    apiClient.get<LeadMatchesResponse>(
      `/leads/me/${encodeURIComponent(leadId)}/matches`,
      { params: { limit } },
    ),

  list: (filters?: LeadFilters) =>
    apiClient.get<LeadPage>("/leads", { params: toQueryParams(filters) }),

  update: (leadId: string, payload: LeadUpdatePayload) =>
    apiClient.patch<Lead>(`/leads/${encodeURIComponent(leadId)}`, payload),

  archive: (leadId: string) =>
    apiClient.delete<void>(`/leads/${encodeURIComponent(leadId)}`),

  getMatches: (leadId: string, limit = 5) =>
    apiClient.get<LeadMatchesResponse>(
      `/leads/${encodeURIComponent(leadId)}/matches`,
      { params: { limit } },
    ),
};
