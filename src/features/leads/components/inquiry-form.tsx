"use client";

import { useState } from "react";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { FiCheckCircle } from "react-icons/fi";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Property } from "@/features/properties/types";
import { cn } from "@/lib/utils";
import { useSubmitInquiry } from "../hooks";
import {
  inquiryFormSchema,
  toInquiryPayload,
  type InquiryFormValues,
} from "../schemas";
import type { Lead } from "../types";

const SELECT_CLASS =
  "h-9 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none transition-[border-color,box-shadow] focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50";

const TEXTAREA_CLASS =
  "w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground outline-none transition-[border-color,box-shadow] placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50";

interface InquiryFormProps {
  property: Property;
}

export function InquiryForm({ property }: InquiryFormProps) {
  const [submittedLead, setSubmittedLead] = useState<Lead | null>(null);
  const submitMutation = useSubmitInquiry();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<InquiryFormValues>({
    resolver: zodResolver(inquiryFormSchema),
    defaultValues: {
      phone: "",
      listing_type: property.listing_type,
      preferred_type: property.property_type,
      preferred_city: property.city,
      preferred_area: property.area,
      budget_min_bdt: "",
      budget_max_bdt: String(Math.round(Number(property.price_bdt))),
      min_bedrooms: property.bedrooms > 0 ? String(property.bedrooms) : "",
      timeline: "within_3_months",
      notes: `Interested in ${property.title} (${property.area}, ${property.city}).`,
    },
  });

  if (submittedLead) {
    return (
      <div className="space-y-4 rounded-lg border border-border bg-secondary/40 p-4">
        <div className="flex items-start gap-2.5">
          <FiCheckCircle className="mt-0.5 size-4 shrink-0 text-emerald-700 dark:text-[#4cc38a]" />
          <div className="space-y-1">
            <p className="text-sm font-medium text-foreground">
              Inquiry recorded
            </p>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {submittedLead.tier === "hot"
                ? "Priority follow-up has been scheduled with our Dhaka advisory desk."
                : "Our advisory team will review your preferences and reach out."}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-border pt-3 text-xs">
          <span className="text-muted-foreground">Qualification score</span>
          <div className="flex items-center gap-2">
            <span className="font-medium tabular-nums text-foreground">
              {submittedLead.score}/100
            </span>
            <Badge variant="outline" className="capitalize">
              {submittedLead.tier}
            </Badge>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <Link
            href="/account#inquiries"
            className={cn(buttonVariants({ size: "sm" }), "w-full")}
          >
            View matched residences
          </Link>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setSubmittedLead(null)}
            className="w-full"
          >
            Send another inquiry
          </Button>
        </div>
      </div>
    );
  }

  const onSubmit = (values: InquiryFormValues) => {
    submitMutation.mutate(toInquiryPayload(values), {
      onSuccess: (lead) => setSubmittedLead(lead),
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <div className="space-y-1.5">
        <Label htmlFor="inquiry-phone">Phone number</Label>
        <Input
          id="inquiry-phone"
          type="tel"
          autoComplete="tel"
          placeholder="+8801711223344"
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? "inquiry-phone-error" : undefined}
          {...register("phone")}
        />
        {errors.phone && (
          <p id="inquiry-phone-error" className="text-xs text-destructive">
            {errors.phone.message}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="inquiry-timeline">Purchase timeline</Label>
        <select
          id="inquiry-timeline"
          className={SELECT_CLASS}
          {...register("timeline")}
        >
          <option value="immediate">Immediate (within 30 days)</option>
          <option value="within_3_months">Within 3 months</option>
          <option value="within_6_months">Within 6 months</option>
          <option value="exploring">Just exploring</option>
        </select>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="inquiry-budget">Maximum budget (BDT)</Label>
        <Input
          id="inquiry-budget"
          type="text"
          inputMode="numeric"
          placeholder="25000000"
          aria-invalid={Boolean(errors.budget_max_bdt)}
          aria-describedby={
            errors.budget_max_bdt ? "inquiry-budget-error" : undefined
          }
          {...register("budget_max_bdt")}
        />
        {errors.budget_max_bdt && (
          <p id="inquiry-budget-error" className="text-xs text-destructive">
            {errors.budget_max_bdt.message}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="inquiry-notes">Notes or questions</Label>
        <textarea
          id="inquiry-notes"
          rows={3}
          className={TEXTAREA_CLASS}
          placeholder="Preferred visit day, financing questions, or floor preference"
          aria-invalid={Boolean(errors.notes)}
          {...register("notes")}
        />
        {errors.notes && (
          <p className="text-xs text-destructive">{errors.notes.message}</p>
        )}
      </div>

      <Button
        type="submit"
        className="h-10 w-full"
        disabled={submitMutation.isPending}
      >
        {submitMutation.isPending ? "Submitting..." : "Request consultation"}
      </Button>
    </form>
  );
}
