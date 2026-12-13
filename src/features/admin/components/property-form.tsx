"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  useCreateProperty,
  useUpdateProperty,
} from "@/features/properties/hooks";
import type { Property } from "@/features/properties/types";
import { ADMIN_SELECT_CLASS, ADMIN_TEXTAREA_CLASS } from "./admin-shared";

const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const CITIES = ["Dhaka", "Chattogram", "Sylhet"] as const;

const propertyFormSchema = z.object({
  isEdit: z.boolean(),
  slug: z.string().trim(),
  title: z
    .string()
    .trim()
    .min(3, "Title must be at least 3 characters")
    .max(255, "Title must be at most 255 characters"),
  description: z
    .string()
    .trim()
    .max(5000, "Description must be at most 5000 characters"),
  property_type: z.enum(["apartment", "house", "commercial", "land"]),
  listing_type: z.enum(["sale", "rent"]),
  price_bdt: z
    .string()
    .trim()
    .refine((v) => /^\d+(\.\d{1,2})?$/.test(v) && Number(v) > 0, {
      message: "Enter a positive price in BDT",
    }),
  city: z.string().trim().min(2, "Select a city").max(100),
  area: z
    .string()
    .trim()
    .min(2, "Area must be at least 2 characters")
    .max(120, "Area must be at most 120 characters"),
  address: z
    .string()
    .trim()
    .max(255, "Address must be at most 255 characters"),
  bedrooms: z
    .string()
    .trim()
    .refine((v) => /^\d+$/.test(v) && Number(v) >= 0 && Number(v) <= 50, {
      message: "Enter bedrooms between 0 and 50",
    }),
  bathrooms: z
    .string()
    .trim()
    .refine((v) => /^\d+$/.test(v) && Number(v) >= 0 && Number(v) <= 50, {
      message: "Enter bathrooms between 0 and 50",
    }),
  area_sqft: z
    .string()
    .trim()
    .refine(
      (v) => /^\d+$/.test(v) && Number(v) > 0 && Number(v) <= 1_000_000,
      {
        message: "Enter floor area between 1 and 1,000,000 sft",
      },
    ),
  status: z.enum(["available", "reserved", "sold", "rented"]),
  amenitiesText: z.string(),
  imageUrlsText: z.string(),
}).superRefine((data, ctx) => {
  if (!data.isEdit) {
    if (data.slug.length < 3 || data.slug.length > 255) {
      ctx.addIssue({
        code: "custom",
        path: ["slug"],
        message: "Slug must be 3 to 255 characters",
      });
    } else if (!SLUG_REGEX.test(data.slug)) {
      ctx.addIssue({
        code: "custom",
        path: ["slug"],
        message: "Use lowercase letters, numbers, and hyphens only",
      });
    }
  }
});

type PropertyFormValues = z.infer<typeof propertyFormSchema>;

function splitCommaList(value: string): string[] {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function splitLineList(value: string): string[] {
  return value
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean);
}

interface PropertyFormProps {
  property?: Property | null;
  onClose: () => void;
}

export function PropertyForm({ property, onClose }: PropertyFormProps) {
  const isEdit = Boolean(property);
  const createMutation = useCreateProperty();
  const updateMutation = useUpdateProperty();

  const cityOptions: string[] =
    property && !CITIES.includes(property.city as (typeof CITIES)[number])
      ? [property.city, ...CITIES]
      : [...CITIES];

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PropertyFormValues>({
    resolver: zodResolver(propertyFormSchema),
    defaultValues: property
      ? {
          isEdit: true,
          slug: property.slug,
          title: property.title,
          description: property.description,
          property_type: property.property_type,
          listing_type: property.listing_type,
          price_bdt: String(Math.round(Number(property.price_bdt))),
          city: property.city,
          area: property.area,
          address: property.address,
          bedrooms: String(property.bedrooms),
          bathrooms: String(property.bathrooms),
          area_sqft: String(property.area_sqft),
          status: property.status,
          amenitiesText: property.amenities.join(", "),
          imageUrlsText: property.image_urls.join("\n"),
        }
      : {
          isEdit: false,
          slug: "",
          title: "",
          description: "",
          property_type: "apartment",
          listing_type: "sale",
          price_bdt: "",
          city: "Dhaka",
          area: "",
          address: "",
          bedrooms: "3",
          bathrooms: "3",
          area_sqft: "",
          status: "available",
          amenitiesText: "",
          imageUrlsText: "",
        },
  });

  const isSubmitting = createMutation.isPending || updateMutation.isPending;

  const onSubmit = (values: PropertyFormValues) => {
    const common = {
      title: values.title,
      description: values.description,
      property_type: values.property_type,
      listing_type: values.listing_type,
      price_bdt: Number(values.price_bdt),
      city: values.city,
      area: values.area,
      address: values.address,
      bedrooms: Number(values.bedrooms),
      bathrooms: Number(values.bathrooms),
      area_sqft: Number(values.area_sqft),
      status: values.status,
      amenities: splitCommaList(values.amenitiesText),
      image_urls: splitLineList(values.imageUrlsText),
    };

    if (property) {
      updateMutation.mutate(
        { slug: property.slug, payload: common },
        { onSuccess: onClose },
      );
    } else {
      createMutation.mutate(
        {
          slug: values.slug,
          ...common,
          extra_details: {},
        },
        { onSuccess: onClose },
      );
    }
  };

  return (
    <section
      aria-label={isEdit ? "Edit property" : "New property"}
      className="rounded-xl border border-border bg-card p-6"
    >
      <div className="mb-6 flex items-center justify-between gap-4 border-b border-border pb-4">
        <div>
          <h2 className="text-lg font-medium text-foreground">
            {isEdit ? `Edit ${property?.title}` : "New property"}
          </h2>
          <p className="text-xs text-muted-foreground">
            {isEdit
              ? `Slug: ${property?.slug}`
              : "All prices in Bangladesh Taka (BDT)"}
          </p>
        </div>
        <Button type="button" variant="ghost" size="sm" onClick={onClose}>
          Cancel
        </Button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <div className="grid gap-4 sm:grid-cols-2">
          {!isEdit && (
            <div className="space-y-1.5">
              <Label htmlFor="prop-slug">Slug</Label>
              <Input
                id="prop-slug"
                placeholder="banani-3bed-sale"
                autoCapitalize="none"
                autoCorrect="off"
                aria-invalid={Boolean(errors.slug)}
                {...register("slug")}
              />
              {errors.slug && (
                <p className="text-xs text-destructive">
                  {errors.slug.message}
                </p>
              )}
            </div>
          )}

          <div className={isEdit ? "space-y-1.5 sm:col-span-2" : "space-y-1.5"}>
            <Label htmlFor="prop-title">Title</Label>
            <Input
              id="prop-title"
              placeholder="Banani 3-Bedroom Flat"
              aria-invalid={Boolean(errors.title)}
              {...register("title")}
            />
            {errors.title && (
              <p className="text-xs text-destructive">{errors.title.message}</p>
            )}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-1.5">
            <Label htmlFor="prop-type">Property type</Label>
            <select
              id="prop-type"
              className={ADMIN_SELECT_CLASS}
              {...register("property_type")}
            >
              <option value="apartment">Apartment</option>
              <option value="house">House</option>
              <option value="commercial">Commercial</option>
              <option value="land">Land</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="prop-listing">Listing type</Label>
            <select
              id="prop-listing"
              className={ADMIN_SELECT_CLASS}
              {...register("listing_type")}
            >
              <option value="sale">For sale</option>
              <option value="rent">For rent</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="prop-status">Status</Label>
            <select
              id="prop-status"
              className={ADMIN_SELECT_CLASS}
              {...register("status")}
            >
              <option value="available">Available</option>
              <option value="reserved">Reserved</option>
              <option value="sold">Sold</option>
              <option value="rented">Rented</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="prop-price">Price (BDT)</Label>
            <Input
              id="prop-price"
              inputMode="decimal"
              placeholder="28000000"
              aria-invalid={Boolean(errors.price_bdt)}
              {...register("price_bdt")}
            />
            {errors.price_bdt && (
              <p className="text-xs text-destructive">
                {errors.price_bdt.message}
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-1.5">
            <Label htmlFor="prop-city">City</Label>
            <select
              id="prop-city"
              className={ADMIN_SELECT_CLASS}
              {...register("city")}
            >
              {cityOptions.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            {errors.city && (
              <p className="text-xs text-destructive">{errors.city.message}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="prop-area">Area</Label>
            <Input
              id="prop-area"
              placeholder="Gulshan-2"
              aria-invalid={Boolean(errors.area)}
              {...register("area")}
            />
            {errors.area && (
              <p className="text-xs text-destructive">{errors.area.message}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="prop-address">Address</Label>
            <Input
              id="prop-address"
              placeholder="Road 71, Gulshan-2, Dhaka 1212"
              aria-invalid={Boolean(errors.address)}
              {...register("address")}
            />
            {errors.address && (
              <p className="text-xs text-destructive">
                {errors.address.message}
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-1.5">
            <Label htmlFor="prop-beds">Bedrooms</Label>
            <Input
              id="prop-beds"
              inputMode="numeric"
              aria-invalid={Boolean(errors.bedrooms)}
              {...register("bedrooms")}
            />
            {errors.bedrooms && (
              <p className="text-xs text-destructive">
                {errors.bedrooms.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="prop-baths">Bathrooms</Label>
            <Input
              id="prop-baths"
              inputMode="numeric"
              aria-invalid={Boolean(errors.bathrooms)}
              {...register("bathrooms")}
            />
            {errors.bathrooms && (
              <p className="text-xs text-destructive">
                {errors.bathrooms.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="prop-sqft">Floor area (sft)</Label>
            <Input
              id="prop-sqft"
              inputMode="numeric"
              placeholder="2100"
              aria-invalid={Boolean(errors.area_sqft)}
              {...register("area_sqft")}
            />
            {errors.area_sqft && (
              <p className="text-xs text-destructive">
                {errors.area_sqft.message}
              </p>
            )}
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="prop-description">Description</Label>
          <textarea
            id="prop-description"
            rows={3}
            className={ADMIN_TEXTAREA_CLASS}
            placeholder="South-facing apartment overlooking the park with backup generator and rooftop garden."
            aria-invalid={Boolean(errors.description)}
            {...register("description")}
          />
          {errors.description && (
            <p className="text-xs text-destructive">
              {errors.description.message}
            </p>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="prop-amenities">Amenities (comma-separated)</Label>
            <Input
              id="prop-amenities"
              placeholder="lift, parking, generator backup, rooftop gym"
              {...register("amenitiesText")}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="prop-images">Image URLs (one per line)</Label>
            <textarea
              id="prop-images"
              rows={2}
              className={ADMIN_TEXTAREA_CLASS}
              placeholder="https://images.unsplash.com/photo-..."
              {...register("imageUrlsText")}
            />
          </div>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Saving..." : "Save property"}
          </Button>
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
        </div>
      </form>
    </section>
  );
}
