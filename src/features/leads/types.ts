import type {
  ListingType,
  Property,
  PropertyType,
} from "@/features/properties/types";

export type LeadStatus =
  | "new"
  | "contacted"
  | "qualified"
  | "visit_scheduled"
  | "closed"
  | "lost";

export type LeadTier = "cold" | "warm" | "hot";

export type LeadTimeline =
  | "immediate"
  | "within_3_months"
  | "within_6_months"
  | "exploring";

export type LeadSource = "web" | "ai_chat" | "phone" | "referral" | "walk_in";

export interface Lead {
  id: string;
  user_id: string | null;
  full_name: string;
  email: string;
  phone: string;
  listing_type: ListingType | null;
  preferred_type: PropertyType | null;
  preferred_city: string;
  preferred_area: string;
  budget_min_bdt: string | null;
  budget_max_bdt: string | null;
  min_bedrooms: number | null;
  timeline: LeadTimeline;
  notes: string;
  source: LeadSource;
  status: LeadStatus;
  score: number;
  tier: LeadTier;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface LeadInquiryPayload {
  phone?: string;
  listing_type?: ListingType | null;
  preferred_type?: PropertyType | null;
  preferred_city?: string;
  preferred_area?: string;
  budget_min_bdt?: number | null;
  budget_max_bdt?: number | null;
  min_bedrooms?: number | null;
  timeline: LeadTimeline;
  notes?: string;
}

export interface PropertyMatch {
  property: Property;
  match_score: number;
  reasons: string[];
}

export interface LeadMatchesResponse {
  lead_id: string;
  lead_score: number;
  lead_tier: LeadTier;
  matches: PropertyMatch[];
}
