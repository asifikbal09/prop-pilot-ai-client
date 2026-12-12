"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { FiMapPin, FiRefreshCw } from "react-icons/fi";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { Button, buttonVariants } from "@/components/ui/button";
import { useProperties } from "@/features/properties/hooks";
import type { Property } from "@/features/properties/types";
import { formatBdtCompact, formatSqft } from "@/lib/format/currency";
import { cn } from "@/lib/utils";

const CITIES = ["All", "Dhaka", "Chattogram", "Sylhet"] as const;
type CityFilter = (typeof CITIES)[number];

const CITY_DIRECTORY = [
  {
    city: "Dhaka",
    neighborhoods:
      "Gulshan-2, Banani, Dhanmondi, Bashundhara R/A, Uttara, Mirpur DOHS",
    note: "Ready apartments, lakeview residences, and diplomatic-zone homes",
  },
  {
    city: "Chattogram",
    neighborhoods: "North Khulshi, Nasirabad, Agrabad, Panchlaish",
    note: "Hill-facing apartments and commercial floor spaces",
  },
  {
    city: "Sylhet",
    neighborhoods: "Zindabazar, Uposhohor, Shahjalal Uposhohor",
    note: "Family residences and diaspora investment properties",
  },
] as const;

function ResidenceCard({
  property,
  featured = false,
}: {
  property: Property;
  featured?: boolean;
}) {
  const imageSrc = property.image_urls[0] || "/images/hero-residence.jpg";
  const handover =
    typeof property.extra_details.handover_status === "string"
      ? property.extra_details.handover_status
      : null;

  return (
    <article
      className={cn(
        "group flex flex-col border-b border-border pb-6",
        featured && "md:col-span-2",
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-lg bg-muted",
          featured ? "aspect-[16/9]" : "aspect-[4/3]",
        )}
      >
        <Image
          src={imageSrc}
          alt={property.title}
          fill
          sizes={
            featured
              ? "(max-width: 768px) 100vw, 66vw"
              : "(max-width: 768px) 100vw, 33vw"
          }
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        />
        <div className="absolute left-3 top-3 flex items-center gap-2">
          <span className="rounded bg-emerald-deep/90 px-2.5 py-1 text-xs font-medium text-[#f9f5ef] backdrop-blur-xs">
            {property.listing_type === "rent" ? "For rent" : "For sale"}
          </span>
          {handover && (
            <span className="rounded bg-background/90 px-2.5 py-1 text-xs font-medium text-foreground backdrop-blur-xs">
              {handover}
            </span>
          )}
        </div>
      </div>

      <div className="mt-4 flex flex-1 flex-col justify-between gap-3">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className="font-heading text-2xl font-normal leading-snug text-foreground">
              {property.title}
            </h3>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
              <FiMapPin className="size-3.5 shrink-0" />
              <span className="truncate">
                {property.area}, {property.city}
              </span>
            </p>
          </div>
          <p className="shrink-0 text-right text-lg font-medium tabular-nums text-foreground">
            {formatBdtCompact(property.price_bdt, {
              listingType: property.listing_type,
            })}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs tabular-nums text-muted-foreground">
          {property.bedrooms > 0 && <span>{property.bedrooms} Bed</span>}
          {property.bathrooms > 0 && <span>{property.bathrooms} Bath</span>}
          <span>{formatSqft(property.area_sqft)}</span>
          <span className="capitalize">{property.property_type}</span>
        </div>
      </div>
    </article>
  );
}

export function LandingPage() {
  const [city, setCity] = useState<CityFilter>("All");

  const propertiesQuery = useProperties({
    city: city === "All" ? undefined : city,
    page_size: 5,
    sort: "newest",
  });

  const properties = propertiesQuery.data?.items ?? [];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Navbar overlay />

      <main id="main-content">
        {/* Full-bleed architectural hero */}
        <section className="relative flex min-h-[92svh] items-center overflow-hidden bg-emerald-deep">
        <Image
          src="/images/hero-residence.jpg"
          alt="Contemporary travertine and teak luxury residential tower at dusk in Dhaka"
          fill
          priority
          sizes="100vw"
          className="object-cover object-right"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(95deg, rgba(9, 34, 28, 0.84) 0%, rgba(9, 34, 28, 0.52) 48%, rgba(9, 34, 28, 0.12) 100%)",
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 pt-32 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
            className="max-w-xl space-y-6"
          >
            <div className="h-px w-12 bg-gold" />
            <h1 className="font-heading text-5xl font-normal leading-[1.03] tracking-[-0.025em] text-[#f9f5ef] sm:text-6xl lg:text-[72px]">
              Residences built for the quiet side of Dhaka
            </h1>
            <p className="max-w-md text-base leading-relaxed text-[#f9f5ef]/80 sm:text-lg">
              Verified apartments, duplexes, and commercial spaces across Dhaka,
              Chattogram, and Sylhet with transparent BDT pricing.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#residences"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-12 bg-[#f9f5ef] px-6 text-sm font-medium text-emerald-deep hover:bg-[#f9f5ef]/90",
                )}
              >
                Explore residences
              </a>
              <Link
                href="/register"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-12 border-white/25 bg-white/5 px-6 text-sm font-normal text-[#f9f5ef] hover:bg-white/15 hover:text-[#f9f5ef]",
                )}
              >
                Create buyer account
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Selected residences — live from FastAPI */}
      <section
        id="residences"
        className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28"
      >
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-border pb-8 md:flex-row md:items-end">
          <div className="space-y-3">
            <div className="h-px w-10 bg-gold" />
            <h2 className="font-heading text-4xl font-normal tracking-[-0.02em] text-foreground sm:text-5xl">
              Selected residences
            </h2>
            <p className="max-w-lg text-sm text-muted-foreground">
              Live inventory synced from PropPilot, priced in Bangladesh Taka
              with floor area and handover details.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter residences by city"
          >
            {CITIES.map((item) => {
              const active = city === item;
              return (
                <button
                  key={item}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCity(item)}
                  className={cn(
                    "h-9 rounded-md px-4 text-sm transition-[color,background-color,border-color,transform] duration-150 active:scale-[0.98]",
                    active
                      ? "bg-primary text-primary-foreground"
                      : "border border-border bg-transparent text-muted-foreground hover:text-foreground",
                  )}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        {propertiesQuery.isPending ? (
          <div className="grid gap-8 md:grid-cols-3">
            {[0, 1, 2, 3, 4].map((slot) => (
              <div
                key={slot}
                className={cn("space-y-3", slot === 0 && "md:col-span-2")}
              >
                <div
                  className={cn(
                    "w-full rounded-lg bg-muted",
                    slot === 0 ? "aspect-[16/9]" : "aspect-[4/3]",
                  )}
                />
                <div className="h-6 w-2/3 rounded bg-muted" />
                <div className="h-4 w-1/3 rounded bg-muted" />
              </div>
            ))}
          </div>
        ) : propertiesQuery.isError ? (
          <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-border bg-card p-8 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <p className="text-base font-medium text-foreground">
                Could not load live listings
              </p>
              <p className="text-sm text-muted-foreground">
                Start the FastAPI server on port 8002 and verify CORS allows
                this origin, then retry.
              </p>
            </div>
            <Button
              variant="outline"
              onClick={() => propertiesQuery.refetch()}
              className="gap-2"
            >
              <FiRefreshCw className="size-4" />
              Retry
            </Button>
          </div>
        ) : properties.length === 0 ? (
          <div className="rounded-xl border border-border bg-card p-10 text-center">
            <p className="font-heading text-2xl font-normal text-foreground">
              No residences listed in {city} yet
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Switch to another city or check back as new developer inventory is
              added.
            </p>
          </div>
        ) : (
          <div className="grid gap-x-8 gap-y-12 md:grid-cols-3">
            {properties.map((property, index) => (
              <ResidenceCard
                key={property.id}
                property={property}
                featured={index === 0 && properties.length >= 2}
              />
            ))}
          </div>
        )}
      </section>

      {/* Editorial market coverage strip */}
      <section id="cities" className="border-t border-border bg-secondary/40">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-12 lg:px-10 lg:py-28">
          <div className="space-y-4 lg:col-span-5">
            <div className="h-px w-10 bg-gold" />
            <h2 className="font-heading text-4xl font-normal leading-tight tracking-[-0.02em] text-foreground sm:text-5xl">
              Three cities, one verified record
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              Every listing carries real BDT pricing, floor area in square feet,
              and neighborhood context so buyers can shortlist before scheduling
              a site visit.
            </p>
          </div>

          <div className="divide-y divide-border lg:col-span-7">
            {CITY_DIRECTORY.map((entry) => (
              <div
                key={entry.city}
                className="grid gap-2 py-6 first:pt-0 last:pb-0 sm:grid-cols-12 sm:gap-6"
              >
                <h3 className="font-heading text-2xl font-normal text-foreground sm:col-span-4">
                  {entry.city}
                </h3>
                <div className="space-y-1.5 sm:col-span-8">
                  <p className="text-sm font-medium text-foreground">
                    {entry.neighborhoods}
                  </p>
                  <p className="text-sm text-muted-foreground">{entry.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      </main>

      <Footer />
    </div>
  );
}
