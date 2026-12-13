import { apiClient, type QueryParams } from "@/lib/api/client";
import type {
  DispatchResult,
  FollowUp,
  FollowUpCreatePayload,
  FollowUpFilters,
  FollowUpPage,
  FollowUpUpdatePayload,
} from "./types";

function toQueryParams(filters?: FollowUpFilters): QueryParams | undefined {
  if (!filters) return undefined;
  return { ...filters };
}

export const followupsApi = {
  list: (filters?: FollowUpFilters) =>
    apiClient.get<FollowUpPage>("/followups", {
      params: toQueryParams(filters),
    }),

  create: (payload: FollowUpCreatePayload) =>
    apiClient.post<FollowUp>("/followups", payload),

  update: (followupId: string, payload: FollowUpUpdatePayload) =>
    apiClient.patch<FollowUp>(
      `/followups/${encodeURIComponent(followupId)}`,
      payload,
    ),

  cancel: (followupId: string) =>
    apiClient.delete<void>(`/followups/${encodeURIComponent(followupId)}`),

  sendNow: (followupId: string) =>
    apiClient.post<FollowUp>(
      `/followups/${encodeURIComponent(followupId)}/send`,
    ),

  processDue: (limit = 50) =>
    apiClient.post<DispatchResult>("/followups/process-due", undefined, {
      params: { limit },
    }),
};
