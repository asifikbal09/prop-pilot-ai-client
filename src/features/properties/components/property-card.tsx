"use client";

import Image from "next/image";
import Link from "next/link";
import { FiMapPin } from "react-icons/fi";
import type { Property } from "@/features/properties/types";
import { formatBdtCompact, formatSqft } from "@/lib/format/currency";
import { cn } from "@/lib/utils";

const STATUS_LABEL: Record<Property["status"], string> = {
  available: "Available",
  under_offer: "Under offer",
  sold: "Sold",
  rented: "Rented",
};

interface PropertyCardProps {
  property: Property;
  featured?: boolean;
}

export function PropertyCard({ property, featured = false }: PropertyCardProps) {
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
      <Link
        href={`/properties/${property.slug}`}
        className="flex flex-1 flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background rounded-lg"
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
            {property.status !== "available" && (
              <span className="rounded bg-destructive/90 px-2.5 py-1 text-xs font-medium text-white">
                {STATUS_LABEL[property.status]}
              </span>
            )}
          </div>
        </div>

        <div className="mt-4 flex flex-1 flex-col justify-between gap-3">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h3 className="font-heading text-2xl font-normal leading-snug text-foreground transition-colors group-hover:text-gold">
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
      </Link>
    </article>
  );
}
