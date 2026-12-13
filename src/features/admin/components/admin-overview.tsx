"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { useFollowUps } from "@/features/followups/hooks";
import { useAdminLeads } from "@/features/leads/hooks";
import { useProperties } from "@/features/properties/hooks";
import { cn } from "@/lib/utils";
import { AdminErrorBanner, LEAD_TIER_CLASS } from "./admin-shared";

interface StatCardProps {
  label: string;
  value: number | undefined;
  loading: boolean;
  caption: string;
}

function StatCard({ label, value, loading, caption }: StatCardProps) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <p className="text-xs text-muted-foreground">{label}</p>
      {loading ? (
        <div className="mt-3 h-8 w-16 rounded bg-muted" />
      ) : (
        <p className="mt-2 text-3xl font-medium tabular-nums text-foreground">
          {value ?? 0}
        </p>
      )}
      <p className="mt-2 text-xs text-muted-foreground">{caption}</p>
    </div>
  );
}

const QUICK_LINKS = [
  {
    href: "/admin/properties",
    label: "Manage properties",
    description: "Create, edit, or archive listings across Bangladesh.",
  },
  {
    href: "/admin/leads",
    label: "Review leads",
    description: "Inspect scores, match properties, and update status.",
  },
  {
    href: "/admin/followups",
    label: "Dispatch follow-ups",
    description: "Send scheduled emails or process due tasks.",
  },
  {
    href: "/admin/knowledge",
    label: "Maintain knowledge",
    description: "Re-ingest policies or add reference chunks.",
  },
] as const;

export function AdminOverview() {
  const propertiesQuery = useProperties({ page_size: 1 });
  const totalLeadsQuery = useAdminLeads({ page_size: 1 });
  const hotLeadsQuery = useAdminLeads({ tier: "hot", page_size: 1 });
  const dueFollowUpsQuery = useFollowUps({
    due_only: true,
    status: "pending",
    page_size: 1,
  });
  const hottestLeadsQuery = useAdminLeads({ sort: "score_desc", page_size: 5 });

  const hottestLeads = hottestLeadsQuery.data?.items ?? [];

  return (
    <div className="space-y-10">
      <div className="space-y-1 border-b border-border pb-6">
        <h1 className="font-heading text-3xl font-normal tracking-tight text-foreground sm:text-4xl">
          Admin overview
        </h1>
        <p className="text-sm text-muted-foreground">
          Live snapshot of active inventory, buyer pipeline, and follow-up
          queue.
        </p>
      </div>

      {/* Stat cards */}
      <section
        aria-label="Key metrics"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        <StatCard
          label="Total listings"
          value={propertiesQuery.data?.total}
          loading={propertiesQuery.isPending}
          caption="Active properties on storefront"
        />
        <StatCard
          label="Total leads"
          value={totalLeadsQuery.data?.total}
          loading={totalLeadsQuery.isPending}
          caption="Active buyer inquiries"
        />
        <StatCard
          label="Hot leads"
          value={hotLeadsQuery.data?.total}
          loading={hotLeadsQuery.isPending}
          caption="High-intent priority buyers"
        />
        <StatCard
          label="Due follow-ups"
          value={dueFollowUpsQuery.data?.total}
          loading={dueFollowUpsQuery.isPending}
          caption="Pending items ready to send"
        />
      </section>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Hottest leads */}
        <section className="space-y-4 lg:col-span-7">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-base font-medium text-foreground">
              Hottest leads
            </h2>
            <Link
              href="/admin/leads"
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              All leads
            </Link>
          </div>

          {hottestLeadsQuery.isPending ? (
            <div className="space-y-2">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-14 rounded-lg bg-muted" />
              ))}
            </div>
          ) : hottestLeadsQuery.isError ? (
            <AdminErrorBanner
              message={
                hottestLeadsQuery.error.message || "Unable to fetch leads"
              }
              onRetry={() => hottestLeadsQuery.refetch()}
            />
          ) : hottestLeads.length === 0 ? (
            <div className="rounded-xl border border-border bg-card p-8 text-center text-sm text-muted-foreground">
              No leads recorded yet.
            </div>
          ) : (
            <ul className="divide-y divide-border rounded-xl border border-border bg-card">
              {hottestLeads.map((lead) => (
                <li
                  key={lead.id}
                  className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 text-sm"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium text-foreground">
                      {lead.full_name}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {lead.preferred_city || "City unspecified"}
                    </p>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <span className="text-xs font-medium tabular-nums text-foreground">
                      {lead.score}/100
                    </span>
                    <Badge
                      variant="outline"
                      className={cn("capitalize", LEAD_TIER_CLASS[lead.tier])}
                    >
                      {lead.tier}
                    </Badge>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Quick links */}
        <section className="space-y-4 lg:col-span-5">
          <h2 className="text-base font-medium text-foreground">Sections</h2>
          <div className="divide-y divide-border rounded-xl border border-border bg-card">
            {QUICK_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block px-5 py-4 transition-colors hover:bg-muted/40"
              >
                <p className="text-sm font-medium text-foreground">
                  {item.label}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {item.description}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
