export type FollowUpChannel = "email" | "phone" | "whatsapp" | "site_visit";

export type FollowUpStatus =
  | "pending"
  | "sent"
  | "completed"
  | "failed"
  | "cancelled";

export type FollowUpTrigger =
  | "manual"
  | "hot_lead"
  | "visit_request"
  | "inactivity"
  | "ai_assistant";

export interface FollowUp {
  id: string;
  lead_id: string;
  property_id: string | null;
  channel: FollowUpChannel;
  trigger: FollowUpTrigger;
  status: FollowUpStatus;
  scheduled_at: string;
  sent_at: string | null;
  subject: string;
  message: string;
  last_error: string;
  created_at: string;
  updated_at: string;
}

export interface FollowUpCreatePayload {
  lead_id: string;
  property_id?: string | null;
  channel?: FollowUpChannel;
  trigger?: FollowUpTrigger;
  scheduled_at?: string | null;
  subject?: string | null;
  message?: string | null;
}

export interface FollowUpUpdatePayload {
  channel?: FollowUpChannel;
  status?: FollowUpStatus;
  scheduled_at?: string;
  subject?: string;
  message?: string;
}

export interface FollowUpFilters {
  lead_id?: string;
  status?: FollowUpStatus;
  channel?: FollowUpChannel;
  trigger?: FollowUpTrigger;
  due_only?: boolean;
  page?: number;
  page_size?: number;
}

export interface FollowUpPage {
  items: FollowUp[];
  total: number;
  page: number;
  page_size: number;
}

export interface DispatchResult {
  processed: number;
  sent: number;
  failed: number;
  items: FollowUp[];
}
