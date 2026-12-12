import { z } from "zod";
import type { LeadInquiryPayload } from "./types";

const optionalPositiveNumberString = z
  .string()
  .trim()
  .refine((val) => val === "" || (/^\d+(\.\d{1,2})?$/.test(val) && Number(val) > 0), {
    message: "Enter a positive amount in BDT",
  });

const optionalBedroomsString = z
  .string()
  .trim()
  .refine(
    (val) => val === "" || (/^\d+$/.test(val) && Number(val) >= 0 && Number(val) <= 50),
    {
      message: "Enter a number between 0 and 50",
    },
  );

export const inquiryFormSchema = z
  .object({
    phone: z
      .string()
      .trim()
      .max(30, "Phone number must be at most 30 characters"),
    listing_type: z.enum(["", "sale", "rent"]),
    preferred_type: z.enum(["", "apartment", "house", "commercial", "land"]),
    preferred_city: z.string().trim().max(100),
    preferred_area: z.string().trim().max(120),
    budget_min_bdt: optionalPositiveNumberString,
    budget_max_bdt: optionalPositiveNumberString,
    min_bedrooms: optionalBedroomsString,
    timeline: z.enum([
      "immediate",
      "within_3_months",
      "within_6_months",
      "exploring",
    ]),
    notes: z.string().trim().max(2000, "Notes must be at most 2000 characters"),
  })
  .refine(
    (data) => {
      if (!data.budget_min_bdt || !data.budget_max_bdt) return true;
      return Number(data.budget_min_bdt) <= Number(data.budget_max_bdt);
    },
    {
      message: "Minimum budget cannot exceed maximum budget",
      path: ["budget_max_bdt"],
    },
  );

export type InquiryFormValues = z.infer<typeof inquiryFormSchema>;

export function toInquiryPayload(values: InquiryFormValues): LeadInquiryPayload {
  return {
    phone: values.phone,
    listing_type: values.listing_type || null,
    preferred_type: values.preferred_type || null,
    preferred_city: values.preferred_city,
    preferred_area: values.preferred_area,
    budget_min_bdt: values.budget_min_bdt ? Number(values.budget_min_bdt) : null,
    budget_max_bdt: values.budget_max_bdt ? Number(values.budget_max_bdt) : null,
    min_bedrooms: values.min_bedrooms ? Number(values.min_bedrooms) : null,
    timeline: values.timeline,
    notes: values.notes,
  };
}
