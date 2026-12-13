"use client";

import { Fragment, useState } from "react";
import Link from "next/link";
import {
  FiChevronDown,
  FiChevronUp,
  FiSearch,
  FiTrash2,
} from "react-icons/fi";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCreateFollowUp } from "@/features/followups/hooks";
import type { FollowUpChannel } from "@/features/followups/types";
import {
  useAdminLeads,
  useArchiveLead,
  useLeadMatches,
  useUpdateLead,
} from "@/features/leads/hooks";
import type {
  Lead,
  LeadSortOption,
  LeadStatus,
  LeadTier,
} from "@/features/leads/types";
import { formatBdtCompact } from "@/lib/format/currency";
import { formatDateTime } from "@/lib/format/date";
import { cn } from "@/lib/utils";
import {
  ADMIN_SELECT_CLASS,
  AdminErrorBanner,
  AdminPagination,
  LEAD_TIER_CLASS,
} from "./admin-shared";

const PAGE_SIZE = 20;

const LEAD_STATUSES: Array<{ value: LeadStatus; label: string }> = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "qualified", label: "Qualified" },
  { value: "visit_scheduled", label: "Visit scheduled" },
  { value: "closed", label: "Closed" },
  { value: "lost", label: "Lost" },
];

function LeadExpandedPanel({
  lead,
  onArchived,
}: {
  lead: Lead;
  onArchived: () => void;
}) {
  const [channel, setChannel] = useState<FollowUpChannel>("email");
  const updateMutation = useUpdateLead();
  const archiveMutation = useArchiveLead();
  const createFollowUpMutation = useCreateFollowUp();
  const matchesQuery = useLeadMatches(lead.id);

  const handleStatusChange = (nextStatus: LeadStatus) => {
    updateMutation.mutate({
      leadId: lead.id,
      payload: { status: nextStatus },
    });
  };

  const handleScheduleFollowUp = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    createFollowUpMutation.mutate({
      lead_id: lead.id,
      channel,
      trigger: "manual",
    });
  };

  const handleArchive = () => {
    if (!window.confirm(`Archive lead "${lead.full_name}"?`)) return;
    archiveMutation.mutate(lead.id, { onSuccess: onArchived });
  };

  const matches = matchesQuery.data?.matches ?? [];

  return (
    <div className="space-y-6 bg-muted/25 p-5">
      <div className="grid gap-6 md:grid-cols-3">
        {/* Status update */}
        <div className="space-y-2">
          <label
            htmlFor={`lead-status-${lead.id}`}
            className="block text-xs font-medium text-muted-foreground"
          >
            Pipeline status
          </label>
          <select
            id={`lead-status-${lead.id}`}
            value={lead.status}
            disabled={updateMutation.isPending}
            onChange={(e) => handleStatusChange(e.target.value as LeadStatus)}
            className={ADMIN_SELECT_CLASS}
          >
            {LEAD_STATUSES.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>

        {/* Schedule follow-up */}
        <form onSubmit={handleScheduleFollowUp} className="space-y-2">
          <label
            htmlFor={`lead-followup-${lead.id}`}
            className="block text-xs font-medium text-muted-foreground"
          >
            Schedule follow-up
          </label>
          <div className="flex gap-2">
            <select
              id={`lead-followup-${lead.id}`}
              value={channel}
              onChange={(e) => setChannel(e.target.value as FollowUpChannel)}
              className={ADMIN_SELECT_CLASS}
            >
              <option value="email">Email</option>
              <option value="phone">Phone</option>
              <option value="whatsapp">WhatsApp</option>
              <option value="site_visit">Site visit</option>
            </select>
            <Button
              type="submit"
              size="sm"
              disabled={createFollowUpMutation.isPending}
              className="h-9 shrink-0 px-3"
            >
              {createFollowUpMutation.isPending ? "Saving..." : "Schedule"}
            </Button>
          </div>
        </form>

        {/* Archive lead */}
        <div className="flex flex-col justify-end md:items-end">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={archiveMutation.isPending}
            onClick={handleArchive}
            className="h-9 gap-1.5 text-destructive hover:bg-destructive/10 hover:text-destructive"
          >
            <FiTrash2 className="size-3.5" />
            <span>Archive lead</span>
          </Button>
        </div>
      </div>

      {lead.notes && (
        <div className="text-xs leading-relaxed text-muted-foreground">
          <span className="font-medium text-foreground">Notes: </span>
          {lead.notes}
        </div>
      )}

      {/* Ranked property matches */}
      <div className="space-y-2.5 border-t border-border pt-4">
        <p className="text-xs font-medium text-muted-foreground">
          Property matches
        </p>

        {matchesQuery.isPending ? (
          <div className="space-y-2">
            <div className="h-12 rounded-lg bg-muted" />
            <div className="h-12 rounded-lg bg-muted" />
          </div>
        ) : matchesQuery.isError ? (
          <p className="text-xs text-destructive">
            {matchesQuery.error.message || "Could not load property matches"}
          </p>
        ) : matches.length === 0 ? (
          <p className="text-xs text-muted-foreground">
            No matching properties found for this buyer profile.
          </p>
        ) : (
          <ul className="divide-y divide-border rounded-lg border border-border bg-card">
            {matches.map(({ property, match_score, reasons }) => (
              <li
                key={property.id}
                className="flex flex-wrap items-start justify-between gap-3 px-4 py-3 text-xs"
              >
                <div className="min-w-0 space-y-1">
                  <Link
                    href={`/properties/${property.slug}`}
                    className="text-sm font-medium text-foreground underline-offset-4 hover:underline"
                  >
                    {property.title}
                  </Link>
                  {reasons.length > 0 && (
                    <p className="text-muted-foreground">
                      {reasons.slice(0, 3).join(" · ")}
                    </p>
                  )}
                </div>
                <div className="text-right tabular-nums">
                  <p className="font-medium text-foreground">
                    {formatBdtCompact(property.price_bdt, {
                      listingType: property.listing_type,
                    })}
                  </p>
                  <p className="text-muted-foreground">{match_score}% match</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export function AdminLeads() {
  const [searchInput, setSearchInput] = useState("");
  const [q, setQ] = useState("");
  const [tier, setTier] = useState<LeadTier | "">("");
  const [status, setStatus] = useState<LeadStatus | "">("");
  const [sort, setSort] = useState<LeadSortOption>("score_desc");
  const [page, setPage] = useState(1);
  const [expandedLeadId, setExpandedLeadId] = useState<string | null>(null);

  const query = useAdminLeads({
    q: q || undefined,
    tier: tier || undefined,
    status: status || undefined,
    sort,
    page,
    page_size: PAGE_SIZE,
  });

  const leads = query.data?.items ?? [];
  const total = query.data?.total ?? 0;

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setQ(searchInput.trim());
    setPage(1);
  };

  return (
    <div className="space-y-8">
      <div className="space-y-1 border-b border-border pb-6">
        <h1 className="font-heading text-3xl font-normal tracking-tight text-foreground sm:text-4xl">
          Leads
        </h1>
        <p className="text-sm text-muted-foreground">
          Qualify buyer inquiries, inspect property matches, and schedule
          follow-ups.
        </p>
      </div>

      {/* Filters */}
      <div className="grid gap-3 md:grid-cols-12">
        <form onSubmit={handleSearch} className="flex gap-2 md:col-span-5">
          <div className="relative flex-1">
            <FiSearch
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden
            />
            <Input
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search name, email, or phone"
              aria-label="Search leads"
              className="h-9 pl-9"
            />
          </div>
          <Button type="submit" variant="outline" className="h-9 px-4">
            Search
          </Button>
        </form>

        <div className="md:col-span-2">
          <select
            aria-label="Filter by tier"
            value={tier}
            onChange={(e) => {
              setTier(e.target.value as LeadTier | "");
              setPage(1);
            }}
            className={ADMIN_SELECT_CLASS}
          >
            <option value="">All tiers</option>
            <option value="hot">Hot</option>
            <option value="warm">Warm</option>
            <option value="cold">Cold</option>
          </select>
        </div>

        <div className="md:col-span-3">
          <select
            aria-label="Filter by status"
            value={status}
            onChange={(e) => {
              setStatus(e.target.value as LeadStatus | "");
              setPage(1);
            }}
            className={ADMIN_SELECT_CLASS}
          >
            <option value="">All statuses</option>
            {LEAD_STATUSES.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <select
            aria-label="Sort leads"
            value={sort}
            onChange={(e) => {
              setSort(e.target.value as LeadSortOption);
              setPage(1);
            }}
            className={ADMIN_SELECT_CLASS}
          >
            <option value="score_desc">Highest score</option>
            <option value="score_asc">Lowest score</option>
            <option value="newest">Newest first</option>
          </select>
        </div>
      </div>

      {query.isPending ? (
        <div className="space-y-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-14 rounded-lg bg-muted" />
          ))}
        </div>
      ) : query.isError ? (
        <AdminErrorBanner
          message={query.error.message || "Unable to fetch leads"}
          onRetry={() => query.refetch()}
        />
      ) : leads.length === 0 ? (
        <div className="rounded-xl border border-border bg-card p-10 text-center">
          <p className="text-sm font-medium text-foreground">No leads found</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Try clearing the search query or tier filter.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="overflow-x-auto rounded-xl border border-border bg-card">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border text-xs text-muted-foreground">
                  <th className="px-4 py-3 font-medium">Buyer</th>
                  <th className="px-4 py-3 font-medium">Phone</th>
                  <th className="px-4 py-3 font-medium">Preference</th>
                  <th className="px-4 py-3 font-medium">Score</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Created</th>
                  <th className="px-4 py-3 font-medium text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {leads.map((lead) => {
                  const isExpanded = expandedLeadId === lead.id;
                  const loc = [lead.preferred_area, lead.preferred_city]
                    .filter(Boolean)
                    .join(", ");
                  const specs = [
                    lead.preferred_type,
                    lead.min_bedrooms !== null && lead.min_bedrooms > 0
                      ? `${lead.min_bedrooms}+ Bed`
                      : null,
                    lead.budget_max_bdt
                      ? formatBdtCompact(lead.budget_max_bdt, {
                          listingType: lead.listing_type ?? undefined,
                        })
                      : null,
                  ]
                    .filter(Boolean)
                    .join(" · ");

                  return (
                    <Fragment key={lead.id}>
                      <tr className="transition-colors hover:bg-muted/30">
                        <td className="px-4 py-3">
                          <p className="font-medium text-foreground">
                            {lead.full_name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {lead.email}
                          </p>
                        </td>
                        <td className="px-4 py-3 tabular-nums text-muted-foreground">
                          {lead.phone || "—"}
                        </td>
                        <td className="px-4 py-3">
                          <p className="text-foreground">
                            {loc || "Any location"}
                          </p>
                          <p className="text-xs capitalize tabular-nums text-muted-foreground">
                            {specs || "No specs"}
                          </p>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <span className="font-medium tabular-nums text-foreground">
                              {lead.score}
                            </span>
                            <Badge
                              variant="outline"
                              className={cn(
                                "capitalize",
                                LEAD_TIER_CLASS[lead.tier],
                              )}
                            >
                              {lead.tier}
                            </Badge>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <Badge variant="outline" className="capitalize">
                            {lead.status.replace("_", " ")}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 text-xs tabular-nums text-muted-foreground">
                          {formatDateTime(lead.created_at)}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            aria-expanded={isExpanded}
                            onClick={() =>
                              setExpandedLeadId(isExpanded ? null : lead.id)
                            }
                            className="h-8 gap-1 px-2.5"
                          >
                            <span>{isExpanded ? "Close" : "Manage"}</span>
                            {isExpanded ? (
                              <FiChevronUp className="size-4" />
                            ) : (
                              <FiChevronDown className="size-4" />
                            )}
                          </Button>
                        </td>
                      </tr>
                      {isExpanded && (
                        <tr>
                          <td colSpan={7} className="p-0">
                            <LeadExpandedPanel
                              lead={lead}
                              onArchived={() => setExpandedLeadId(null)}
                            />
                          </td>
                        </tr>
                      )}
                    </Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>

          <AdminPagination
            page={page}
            total={total}
            pageSize={PAGE_SIZE}
            onPageChange={setPage}
          />
        </div>
      )}
    </div>
  );
}
