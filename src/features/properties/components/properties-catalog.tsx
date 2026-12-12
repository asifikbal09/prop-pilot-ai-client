"use client";

import { useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  FiChevronLeft,
  FiChevronRight,
  FiRefreshCw,
  FiSearch,
  FiX,
} from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useProperties } from "@/features/properties/hooks";
import type {
  ListingType,
  PropertyFilters,
  PropertySort,
  PropertyType,
} from "@/features/properties/types";
import { PropertyCard } from "./property-card";

const PAGE_SIZE = 9;

const CITIES = ["Dhaka", "Chattogram", "Sylhet"] as const;

const BUDGET_PRESETS = [
  { label: "Any budget", value: "" },
  { label: "Up to ৳50,000 (Rent)", value: "50000" },
  { label: "Up to ৳1 Lakh (Rent)", value: "100000" },
  { label: "Up to ৳1.5 Cr", value: "15000000" },
  { label: "Up to ৳2.5 Cr", value: "25000000" },
  { label: "Up to ৳4 Cr", value: "40000000" },
  { label: "Up to ৳6 Cr", value: "60000000" },
] as const;

const SELECT_CLASS =
  "h-9 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none transition-[border-color,box-shadow] focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50";

function parsePositiveInt(val: string | null): number | undefined {
  if (!val) return undefined;
  const n = Number(val);
  return Number.isInteger(n) && n > 0 ? n : undefined;
}

export function PropertiesCatalog() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const qParam = searchParams.get("q") ?? "";
  const [searchInput, setSearchInput] = useState(qParam);

  const city = searchParams.get("city") || undefined;
  const listingType =
    (searchParams.get("listing_type") as ListingType | null) || undefined;
  const propertyType =
    (searchParams.get("property_type") as PropertyType | null) || undefined;
  const minBedrooms = parsePositiveInt(searchParams.get("min_bedrooms"));
  const maxPrice = parsePositiveInt(searchParams.get("max_price"));
  const sort = (searchParams.get("sort") as PropertySort | null) || "newest";
  const page = parsePositiveInt(searchParams.get("page")) ?? 1;

  const filters: PropertyFilters = {
    q: qParam || undefined,
    city,
    listing_type: listingType,
    property_type: propertyType,
    min_bedrooms: minBedrooms,
    max_price: maxPrice,
    sort,
    page,
    page_size: PAGE_SIZE,
  };

  const query = useProperties(filters);
  const properties = query.data?.items ?? [];
  const total = query.data?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const hasActiveFilters = Boolean(
    qParam || city || listingType || propertyType || minBedrooms || maxPrice,
  );

  const updateParams = (updates: Record<string, string | undefined>) => {
    const next = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(updates)) {
      if (value) {
        next.set(key, value);
      } else {
        next.delete(key);
      }
    }
    if (!("page" in updates)) {
      next.delete("page");
    }
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const handleSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    updateParams({ q: searchInput.trim() || undefined });
  };

  const clearAll = () => {
    setSearchInput("");
    router.replace(pathname, { scroll: false });
  };

  return (
    <main
      id="main-content"
      className="mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:py-16"
    >
      {/* Editorial page header */}
      <div className="mb-10 flex flex-col justify-between gap-4 border-b border-border pb-8 sm:flex-row sm:items-end">
        <div className="space-y-3">
          <div className="h-px w-10 bg-gold" />
          <h1 className="font-heading text-4xl font-normal tracking-[-0.02em] text-foreground sm:text-5xl">
            Residences
          </h1>
          <p className="max-w-xl text-sm text-muted-foreground">
            Filter verified listings across Dhaka, Chattogram, and Sylhet by
            city, budget in BDT, configuration, and floor area.
          </p>
        </div>

        <p className="text-sm tabular-nums text-muted-foreground">
          {query.isPending
            ? "Loading inventory"
            : `${total} ${total === 1 ? "listing" : "listings"}`}
        </p>
      </div>

      {/* Filter bar */}
      <section
        aria-label="Filter properties"
        className="mb-10 space-y-4 rounded-xl border border-border bg-card p-5"
      >
        <form
          onSubmit={handleSearchSubmit}
          className="flex flex-col gap-3 sm:flex-row"
        >
          <div className="relative flex-1">
            <FiSearch
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden
            />
            <Input
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search neighborhood, road, or project title"
              aria-label="Search properties"
              enterKeyHint="search"
              className="h-9 pl-9"
            />
          </div>
          <Button type="submit" className="h-9 px-5">
            Search
          </Button>
          {hasActiveFilters && (
            <Button
              type="button"
              variant="outline"
              onClick={clearAll}
              className="h-9 gap-1.5"
            >
              <FiX className="size-4" />
              Clear filters
            </Button>
          )}
        </form>

        <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          <select
            aria-label="City"
            value={city ?? ""}
            onChange={(e) =>
              updateParams({ city: e.target.value || undefined })
            }
            className={SELECT_CLASS}
          >
            <option value="">All cities</option>
            {CITIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <select
            aria-label="Listing type"
            value={listingType ?? ""}
            onChange={(e) =>
              updateParams({ listing_type: e.target.value || undefined })
            }
            className={SELECT_CLASS}
          >
            <option value="">Buy or rent</option>
            <option value="sale">For sale</option>
            <option value="rent">For rent</option>
          </select>

          <select
            aria-label="Property type"
            value={propertyType ?? ""}
            onChange={(e) =>
              updateParams({ property_type: e.target.value || undefined })
            }
            className={SELECT_CLASS}
          >
            <option value="">All types</option>
            <option value="apartment">Apartment</option>
            <option value="house">House</option>
            <option value="commercial">Commercial</option>
            <option value="land">Land</option>
          </select>

          <select
            aria-label="Minimum bedrooms"
            value={minBedrooms ? String(minBedrooms) : ""}
            onChange={(e) =>
              updateParams({ min_bedrooms: e.target.value || undefined })
            }
            className={SELECT_CLASS}
          >
            <option value="">Any bedrooms</option>
            <option value="1">1+ bedrooms</option>
            <option value="2">2+ bedrooms</option>
            <option value="3">3+ bedrooms</option>
            <option value="4">4+ bedrooms</option>
          </select>

          <select
            aria-label="Maximum budget"
            value={maxPrice ? String(maxPrice) : ""}
            onChange={(e) =>
              updateParams({ max_price: e.target.value || undefined })
            }
            className={SELECT_CLASS}
          >
            {BUDGET_PRESETS.map((preset) => (
              <option key={preset.label} value={preset.value}>
                {preset.label}
              </option>
            ))}
          </select>

          <select
            aria-label="Sort listings"
            value={sort}
            onChange={(e) => updateParams({ sort: e.target.value })}
            className={SELECT_CLASS}
          >
            <option value="newest">Newest first</option>
            <option value="price_asc">Price: Low to high</option>
            <option value="price_desc">Price: High to low</option>
            <option value="area_desc">Largest floor area</option>
          </select>
        </div>
      </section>

      {/* Results grid */}
      {query.isPending ? (
        <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div key={idx} className="space-y-3">
              <div className="aspect-[4/3] w-full rounded-lg bg-muted" />
              <div className="h-6 w-3/4 rounded bg-muted" />
              <div className="h-4 w-1/2 rounded bg-muted" />
            </div>
          ))}
        </div>
      ) : query.isError ? (
        <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-border bg-card p-8 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <p className="text-base font-medium text-foreground">
              Could not load listings
            </p>
            <p className="text-sm text-muted-foreground">
              {query.error.message ||
                "Verify the FastAPI backend is running on port 8002 and retry."}
            </p>
          </div>
          <Button
            variant="outline"
            onClick={() => query.refetch()}
            className="gap-2"
          >
            <FiRefreshCw className="size-4" />
            Retry
          </Button>
        </div>
      ) : properties.length === 0 ? (
        <div className="rounded-xl border border-border bg-card p-12 text-center">
          <p className="font-heading text-2xl font-normal text-foreground">
            No matching residences found
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Widen your budget, city, or bedroom filter to see more available
            listings.
          </p>
          {hasActiveFilters && (
            <Button variant="outline" onClick={clearAll} className="mt-5">
              Reset all filters
            </Button>
          )}
        </div>
      ) : (
        <>
          <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {properties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>

          {totalPages > 1 && (
            <nav
              aria-label="Pagination"
              className="mt-14 flex items-center justify-between border-t border-border pt-6"
            >
              <Button
                variant="outline"
                disabled={page <= 1}
                onClick={() => updateParams({ page: String(page - 1) })}
                className="gap-1.5"
              >
                <FiChevronLeft className="size-4" />
                Previous
              </Button>
              <span className="text-sm tabular-nums text-muted-foreground">
                Page {page} of {totalPages}
              </span>
              <Button
                variant="outline"
                disabled={page >= totalPages}
                onClick={() => updateParams({ page: String(page + 1) })}
                className="gap-1.5"
              >
                Next
                <FiChevronRight className="size-4" />
              </Button>
            </nav>
          )}
        </>
      )}
    </main>
  );
}
