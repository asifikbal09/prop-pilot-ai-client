"use client";

import { useState } from "react";
import Link from "next/link";
import { FiEdit2, FiExternalLink, FiPlus, FiSearch, FiTrash2 } from "react-icons/fi";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useArchiveProperty, useProperties } from "@/features/properties/hooks";
import type { Property } from "@/features/properties/types";
import { formatBdtCompact } from "@/lib/format/currency";
import { cn } from "@/lib/utils";
import {
  ADMIN_SELECT_CLASS,
  AdminErrorBanner,
  AdminPagination,
} from "./admin-shared";
import { PropertyForm } from "./property-form";

const PAGE_SIZE = 20;
const CITIES = ["Dhaka", "Chattogram", "Sylhet"] as const;

export function AdminProperties() {
  const [searchInput, setSearchInput] = useState("");
  const [q, setQ] = useState("");
  const [city, setCity] = useState("");
  const [page, setPage] = useState(1);
  const [formState, setFormState] = useState<
    { mode: "closed" } | { mode: "create" } | { mode: "edit"; property: Property }
  >({ mode: "closed" });

  const query = useProperties({
    q: q || undefined,
    city: city || undefined,
    page,
    page_size: PAGE_SIZE,
    sort: "newest",
  });
  const archiveMutation = useArchiveProperty();

  const properties = query.data?.items ?? [];
  const total = query.data?.total ?? 0;

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setQ(searchInput.trim());
    setPage(1);
  };

  const handleArchive = (property: Property) => {
    if (!window.confirm(`Archive "${property.title}"?`)) return;
    archiveMutation.mutate(property.slug, {
      onSuccess: () => {
        if (
          formState.mode === "edit" &&
          formState.property.slug === property.slug
        ) {
          setFormState({ mode: "closed" });
        }
      },
    });
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
        <div className="space-y-1">
          <h1 className="font-heading text-3xl font-normal tracking-tight text-foreground sm:text-4xl">
            Properties
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage residential and commercial inventory in BDT.
          </p>
        </div>

        <Button
          type="button"
          onClick={() => setFormState({ mode: "create" })}
          className="gap-1.5"
        >
          <FiPlus className="size-4" />
          New property
        </Button>
      </div>

      {formState.mode !== "closed" && (
        <PropertyForm
          key={
            formState.mode === "edit" ? formState.property.slug : "create-new"
          }
          property={formState.mode === "edit" ? formState.property : null}
          onClose={() => setFormState({ mode: "closed" })}
        />
      )}

      {/* Filter bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <form onSubmit={handleSearch} className="flex flex-1 gap-2">
          <div className="relative flex-1">
            <FiSearch
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden
            />
            <Input
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search title, area, or slug"
              aria-label="Search properties"
              className="h-9 pl-9"
            />
          </div>
          <Button type="submit" variant="outline" className="h-9 px-4">
            Search
          </Button>
        </form>

        <div className="sm:w-44">
          <select
            aria-label="Filter by city"
            value={city}
            onChange={(e) => {
              setCity(e.target.value);
              setPage(1);
            }}
            className={ADMIN_SELECT_CLASS}
          >
            <option value="">All cities</option>
            {CITIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      {query.isPending ? (
        <div className="space-y-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-12 rounded-lg bg-muted" />
          ))}
        </div>
      ) : query.isError ? (
        <AdminErrorBanner
          message={query.error.message || "Unable to fetch properties"}
          onRetry={() => query.refetch()}
        />
      ) : properties.length === 0 ? (
        <div className="rounded-xl border border-border bg-card p-10 text-center">
          <p className="text-sm font-medium text-foreground">
            No properties match these filters
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Adjust the search or create a new property listing.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="overflow-x-auto rounded-xl border border-border bg-card">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border text-xs text-muted-foreground">
                  <th className="px-4 py-3 font-medium">Title</th>
                  <th className="px-4 py-3 font-medium">Location</th>
                  <th className="px-4 py-3 font-medium">Type</th>
                  <th className="px-4 py-3 font-medium">Listing</th>
                  <th className="px-4 py-3 font-medium text-right">Price</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {properties.map((property) => (
                  <tr
                    key={property.id}
                    className="transition-colors hover:bg-muted/30"
                  >
                    <td className="px-4 py-3">
                      <p className="font-medium text-foreground">
                        {property.title}
                      </p>
                      <p className="font-mono text-xs text-muted-foreground">
                        {property.slug}
                      </p>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {property.city} · {property.area}
                    </td>
                    <td className="px-4 py-3 capitalize text-muted-foreground">
                      {property.property_type}
                    </td>
                    <td className="px-4 py-3 capitalize text-muted-foreground">
                      {property.listing_type}
                    </td>
                    <td className="px-4 py-3 text-right font-medium tabular-nums text-foreground">
                      {formatBdtCompact(property.price_bdt, {
                        listingType: property.listing_type,
                      })}
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant="outline" className="capitalize">
                        {property.status}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1.5">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            setFormState({ mode: "edit", property })
                          }
                          aria-label={`Edit ${property.title}`}
                          className="h-8 gap-1 px-2.5"
                        >
                          <FiEdit2 className="size-3.5" />
                          <span>Edit</span>
                        </Button>
                        <Link
                          href={`/properties/${property.slug}`}
                          aria-label={`View ${property.title}`}
                          className={cn(
                            buttonVariants({ variant: "ghost", size: "sm" }),
                            "h-8 gap-1 px-2.5",
                          )}
                        >
                          <FiExternalLink className="size-3.5" />
                          <span>View</span>
                        </Link>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          disabled={archiveMutation.isPending}
                          onClick={() => handleArchive(property)}
                          aria-label={`Archive ${property.title}`}
                          className="h-8 gap-1 px-2.5 text-destructive hover:bg-destructive/10 hover:text-destructive"
                        >
                          <FiTrash2 className="size-3.5" />
                          <span>Archive</span>
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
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
