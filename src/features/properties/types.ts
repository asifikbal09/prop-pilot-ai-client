export type PropertyType = "apartment" | "house" | "commercial" | "land";
export type ListingType = "sale" | "rent";
export type PropertyStatus = "available" | "reserved" | "sold" | "rented";
export type PropertySort = "newest" | "price_asc" | "price_desc" | "area_desc";

export interface Property {
  id: string;
  slug: string;
  title: string;
  description: string;
  property_type: PropertyType;
  listing_type: ListingType;
  price_bdt: string;
  area: string;
  city: string;
  address: string;
  bedrooms: number;
  bathrooms: number;
  area_sqft: number;
  amenities: string[];
  image_urls: string[];
  extra_details: Record<string, unknown>;
  status: PropertyStatus;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface PropertyCreatePayload {
  slug: string;
  title: string;
  description: string;
  property_type: PropertyType;
  listing_type: ListingType;
  price_bdt: number;
  area: string;
  city: string;
  address: string;
  bedrooms: number;
  bathrooms: number;
  area_sqft: number;
  amenities: string[];
  image_urls: string[];
  extra_details: Record<string, unknown>;
  status: PropertyStatus;
}

export interface PropertyUpdatePayload {
  title?: string;
  description?: string;
  property_type?: PropertyType;
  listing_type?: ListingType;
  price_bdt?: number;
  area?: string;
  city?: string;
  address?: string;
  bedrooms?: number;
  bathrooms?: number;
  area_sqft?: number;
  amenities?: string[];
  image_urls?: string[];
  status?: PropertyStatus;
}

export interface PropertyFilters {
  q?: string;
  city?: string;
  area?: string;
  property_type?: PropertyType;
  listing_type?: ListingType;
  status?: PropertyStatus;
  min_price?: number;
  max_price?: number;
  min_bedrooms?: number;
  sort?: PropertySort;
  page?: number;
  page_size?: number;
}

export interface PropertyPage {
  items: Property[];
  total: number;
  page: number;
  page_size: number;
}
