"use client";

import { useState } from "react";
import Link from "next/link";
import { FiChevronDown, FiChevronUp, FiMapPin } from "react-icons/fi";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatBdtCompact, formatSqft } from "@/lib/format/currency";
import { cn } from "@/lib/utils";
import { useMyLeadMatches, useMyLeads } from "../hooks";
import type { Lead, LeadTier, LeadTimeline } from "../types";

const TIMELINE_LABEL: Record<LeadTimeline, string> = {
  immediate: "Immediate",
  within_3_months: "Within 3 months",
  within_6_months: "Within 6 months",
  exploring: "Exploring",
};

const TIER_CLASS: Record<LeadTier, string> = {
  hot: "border-gold/60 bg-gold/15 text-foreground",
  warm: "border-border bg-secondary text-secondary-foreground",
  cold: "border-border text-muted-foreground",
};

function LeadMatchesPanel({ leadId }: { leadId: string }) {
  const query = useMyLeadMatches(leadId);

  if (query.isPending) {
    return (
      <div className="mt-4 space-y-2 border-t border-border pt-4">
        <div className="h-14 rounded-lg bg-muted" />
        <div className="h-14 rounded-lg bg-muted" />
      </div>
    );
  }

  if (query.isError) {
    return (
      <p className="mt-4 border-t border-border pt-4 text-xs text-destructive">
        {query.error.message || "Could not load matched residences"}
      </p>
    );
  }

  const matches = query.data?.matches ?? [];
  if (matches.length === 0) {
    return (
      <p className="mt-4 border-t border-border pt-4 text-xs text-muted-foreground">
        No matching residences found for these criteria yet.
      </p>
    );
  }

  return (
    <div className="mt-4 space-y-3 border-t border-border pt-4">
      <p className="text-xs font-medium text-muted-foreground">
        Top matched residences
      </p>
      <ul className="divide-y divide-border rounded-lg border border-border bg-background">
        {matches.map(({ property, match_score, reasons }) => (
          <li key={property.id} className="p-3.5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0 space-y-1">
                <Link
                  href={`/properties/${property.slug}`}
                  className="font-heading text-xl font-normal text-foreground transition-colors hover:text-gold"
                >
                  {property.title}
                </Link>
                <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <FiMapPin className="size-3.5 shrink-0" />
                  <span>
                    {property.area}, {property.city}
                  </span>
                  <span>·</span>
                  <span className="tabular-nums">
                    {formatSqft(property.area_sqft)}
                  </span>
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium tabular-nums text-foreground">
                  {formatBdtCompact(property.price_bdt, {
                    listingType: property.listing_type,
                  })}
                </p>
                <p className="text-xs tabular-nums text-muted-foreground">
                  {match_score}% match
                </p>
              </div>
            </div>
            {reasons.length > 0 && (
              <p className="mt-2 text-xs text-muted-foreground">
                {reasons.slice(0, 3).join(" · ")}
              </p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

function InquiryRow({ lead }: { lead: Lead }) {
  const [expanded, setExpanded] = useState(false);

  const location = [lead.preferred_area, lead.preferred_city]
    .filter(Boolean)
    .join(", ");

  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className={cn("capitalize", TIER_CLASS[lead.tier])}>
              {lead.tier} · {lead.score}/100
            </Badge>
            <Badge variant="outline" className="capitalize">
              {lead.status.replace("_", " ")}
            </Badge>
            <span className="text-xs text-muted-foreground">
              {TIMELINE_LABEL[lead.timeline]}
            </span>
          </div>
          <p className="font-heading text-2xl font-normal text-foreground">
            {location || "General property inquiry"}
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs tabular-nums text-muted-foreground">
            {lead.listing_type && (
              <span className="capitalize">For {lead.listing_type}</span>
            )}
            {lead.preferred_type && (
              <span className="capitalize">{lead.preferred_type}</span>
            )}
            {lead.min_bedrooms !== null && lead.min_bedrooms > 0 && (
              <span>{lead.min_bedrooms}+ Bed</span>
            )}
            {lead.budget_max_bdt && (
              <span>
                Up to{" "}
                {formatBdtCompact(lead.budget_max_bdt, {
                  listingType: lead.listing_type ?? undefined,
                })}
              </span>
            )}
          </div>
          {lead.notes && (
            <p className="pt-1 text-xs leading-relaxed text-muted-foreground">
              {lead.notes}
            </p>
          )}
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="gap-1.5"
        >
          <span>{expanded ? "Hide matches" : "View matches"}</span>
          {expanded ? (
            <FiChevronUp className="size-4" />
          ) : (
            <FiChevronDown className="size-4" />
          )}
        </Button>
      </div>

      {expanded && <LeadMatchesPanel leadId={lead.id} />}
    </div>
  );
}

export function MyInquiriesSection() {
  const query = useMyLeads();

  return (
    <Card id="inquiries" className="mt-6">
      <CardHeader className="flex flex-row flex-wrap items-end justify-between gap-4">
        <div>
          <CardTitle className="font-heading text-2xl font-normal">
            My inquiries
          </CardTitle>
          <CardDescription>
            Submitted buyer inquiries with qualification scores and matched
            residences
          </CardDescription>
        </div>
        <Link
          href="/properties"
          className={buttonVariants({ variant: "outline", size: "sm" })}
        >
          Browse residences
        </Link>
      </CardHeader>

      <CardContent>
        {query.isPending ? (
          <div className="space-y-3">
            <div className="h-24 rounded-lg bg-muted" />
            <div className="h-24 rounded-lg bg-muted" />
          </div>
        ) : query.isError ? (
          <p className="text-sm text-destructive">
            {query.error.message || "Could not load your inquiries"}
          </p>
        ) : (query.data?.length ?? 0) === 0 ? (
          <div className="rounded-lg border border-dashed border-border p-8 text-center">
            <p className="text-sm font-medium text-foreground">
              No inquiries submitted yet
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Open any residence and request a consultation to get matched
              listings here.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {query.data.map((lead) => (
              <InquiryRow key={lead.id} lead={lead} />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
