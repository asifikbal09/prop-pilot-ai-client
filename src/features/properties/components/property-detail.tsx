"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { FiArrowLeft, FiCheck, FiMapPin, FiRefreshCw } from "react-icons/fi";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useCurrentUser } from "@/features/auth/hooks";
import { useProperty } from "@/features/properties/hooks";
import {
  formatBdtCompact,
  formatBdtExact,
  formatSqft,
} from "@/lib/format/currency";
import { cn } from "@/lib/utils";

function formatDetailKey(key: string): string {
  const spaced = key.replace(/_/g, " ").trim();
  if (!spaced) return key;
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}

function formatDetailValue(value: unknown): string {
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (value === null || value === undefined) return "—";
  return String(value);
}

export function PropertyDetail() {
  const params = useParams<{ slug: string }>();
  const slug = typeof params?.slug === "string" ? params.slug : "";

  const { data: user } = useCurrentUser();
  const query = useProperty(slug);
  const [selectedImage, setSelectedImage] = useState(0);

  if (query.isPending) {
    return (
      <main
        id="main-content"
        className="mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:py-16"
      >
        <div className="h-5 w-32 rounded bg-muted" />
        <div className="mt-6 h-12 w-2/3 rounded bg-muted" />
        <div className="mt-8 aspect-[16/9] w-full rounded-xl bg-muted" />
      </main>
    );
  }

  if (query.isError || !query.data) {
    return (
      <main
        id="main-content"
        className="mx-auto max-w-3xl px-6 py-20 text-center"
      >
        <h1 className="font-heading text-4xl font-normal text-foreground">
          Residence not available
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          {query.error?.message ||
            "This listing may have been archived or the server is unreachable."}
        </p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <Link href="/properties" className={buttonVariants()}>
            Back to residences
          </Link>
          <Button
            variant="outline"
            onClick={() => query.refetch()}
            className="gap-2"
          >
            <FiRefreshCw className="size-4" />
            Retry
          </Button>
        </div>
      </main>
    );
  }

  const property = query.data;
  const images =
    property.image_urls.length > 0
      ? property.image_urls
      : ["/images/hero-residence.jpg"];
  const activeImage = images[selectedImage] ?? images[0];
  const extraEntries = Object.entries(property.extra_details);

  return (
    <main
      id="main-content"
      className="mx-auto max-w-7xl px-6 py-10 lg:px-10 lg:py-14"
    >
      <Link
        href="/properties"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <FiArrowLeft className="size-4" />
        <span>All residences</span>
      </Link>

      {/* Editorial header */}
      <div className="mt-6 flex flex-col justify-between gap-6 border-b border-border pb-8 lg:flex-row lg:items-end">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="bg-emerald-deep text-[#f9f5ef] hover:bg-emerald-deep">
              {property.listing_type === "rent" ? "For rent" : "For sale"}
            </Badge>
            <Badge variant="outline" className="capitalize">
              {property.property_type}
            </Badge>
            <Badge variant="outline" className="capitalize">
              {property.status.replace("_", " ")}
            </Badge>
          </div>
          <h1 className="max-w-3xl font-heading text-4xl font-normal leading-tight tracking-[-0.02em] text-foreground sm:text-5xl">
            {property.title}
          </h1>
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <FiMapPin className="size-4 shrink-0" />
            <span>
              {property.address || `${property.area}, ${property.city}`}
            </span>
          </p>
        </div>

        <div className="shrink-0 lg:text-right">
          <p className="text-3xl font-medium tabular-nums text-foreground">
            {formatBdtCompact(property.price_bdt, {
              listingType: property.listing_type,
            })}
          </p>
          <p className="mt-1 text-xs tabular-nums text-muted-foreground">
            {formatBdtExact(property.price_bdt)} BDT
          </p>
        </div>
      </div>

      {/* Main gallery */}
      <section aria-label="Property photographs" className="mt-8 space-y-3">
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-muted">
          <Image
            src={activeImage}
            alt={property.title}
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1200px"
            className="object-cover"
          />
        </div>

        {images.length > 1 && (
          <div className="flex gap-3 overflow-x-auto pb-1">
            {images.map((url, idx) => (
              <button
                key={`${url}-${idx}`}
                type="button"
                onClick={() => setSelectedImage(idx)}
                aria-label={`View photo ${idx + 1}`}
                aria-pressed={idx === selectedImage}
                className={cn(
                  "relative aspect-[4/3] w-28 shrink-0 overflow-hidden rounded-lg border-2 transition-colors",
                  idx === selectedImage
                    ? "border-gold"
                    : "border-transparent opacity-75 hover:opacity-100",
                )}
              >
                <Image
                  src={url}
                  alt={`${property.title} photo ${idx + 1}`}
                  fill
                  sizes="112px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Two-column architectural breakdown */}
      <div className="mt-12 grid gap-12 lg:grid-cols-12">
        <div className="space-y-10 lg:col-span-8">
          {/* Spec strip */}
          <dl className="grid grid-cols-2 gap-6 border-y border-border py-6 sm:grid-cols-4">
            <div>
              <dt className="text-xs text-muted-foreground">Bedrooms</dt>
              <dd className="mt-1 text-xl font-medium tabular-nums text-foreground">
                {property.bedrooms > 0 ? property.bedrooms : "—"}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Bathrooms</dt>
              <dd className="mt-1 text-xl font-medium tabular-nums text-foreground">
                {property.bathrooms > 0 ? property.bathrooms : "—"}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Floor area</dt>
              <dd className="mt-1 text-xl font-medium tabular-nums text-foreground">
                {formatSqft(property.area_sqft)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Neighborhood</dt>
              <dd className="mt-1 text-xl font-medium text-foreground">
                {property.area}
              </dd>
            </div>
          </dl>

          {/* Description */}
          {property.description && (
            <section className="space-y-3">
              <h2 className="font-heading text-2xl font-normal text-foreground">
                Overview
              </h2>
              <p className="max-w-[70ch] text-sm leading-relaxed text-muted-foreground">
                {property.description}
              </p>
            </section>
          )}

          {/* Amenities */}
          {property.amenities.length > 0 && (
            <section className="space-y-4">
              <h2 className="font-heading text-2xl font-normal text-foreground">
                Amenities
              </h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {property.amenities.map((amenity) => (
                  <li
                    key={amenity}
                    className="flex items-center gap-2.5 text-sm text-foreground"
                  >
                    <FiCheck className="size-4 shrink-0 text-gold" />
                    <span className="capitalize">{amenity}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Extra details */}
          {extraEntries.length > 0 && (
            <section className="space-y-4">
              <h2 className="font-heading text-2xl font-normal text-foreground">
                Property details
              </h2>
              <dl className="divide-y divide-border rounded-xl border border-border bg-card px-5">
                {extraEntries.map(([key, value]) => (
                  <div
                    key={key}
                    className="flex items-center justify-between gap-4 py-3.5 text-sm"
                  >
                    <dt className="text-muted-foreground">
                      {formatDetailKey(key)}
                    </dt>
                    <dd className="font-medium tabular-nums text-foreground">
                      {formatDetailValue(value)}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
        </div>

        {/* Sticky inquiry sidebar */}
        <aside className="lg:col-span-4">
          <div className="sticky top-24 space-y-5 rounded-xl border border-border bg-card p-6">
            <div className="space-y-1.5">
              <p className="font-heading text-2xl font-normal text-foreground">
                Arrange a private viewing
              </p>
              <p className="text-sm text-muted-foreground">
                Request floor plans, payment schedules, or a guided site visit
                in {property.area}.
              </p>
            </div>

            <Separator />

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Asking price</span>
                <span className="font-medium tabular-nums text-foreground">
                  {formatBdtCompact(property.price_bdt, {
                    listingType: property.listing_type,
                  })}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Location</span>
                <span className="font-medium text-foreground">
                  {property.area}, {property.city}
                </span>
              </div>
            </div>

            {user ? (
              <div className="space-y-2">
                <Link
                  href={`/account?inquire=${encodeURIComponent(property.slug)}`}
                  className={cn(buttonVariants(), "w-full h-10")}
                >
                  Request consultation
                </Link>
                <p className="text-xs text-muted-foreground">
                  Signed in as {user.full_name}. Direct inquiry form arrives in
                  Phase 4.
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                <Link
                  href={`/login?next=${encodeURIComponent(`/properties/${property.slug}`)}`}
                  className={cn(buttonVariants(), "w-full h-10")}
                >
                  Sign in to inquire
                </Link>
                <p className="text-xs text-muted-foreground">
                  Sign in to submit an inquiry and receive matched listings.
                </p>
              </div>
            )}
          </div>
        </aside>
      </div>
    </main>
  );
}
