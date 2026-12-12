export type PropertyType = "apartment" | "house" | "commercial" | "land";
export type ListingType = "sale" | "rent";
export type PropertyStatus = "available" | "under_offer" | "sold" | "rented";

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

export interface PropertyPage {
  items: Property[];
  total: number;
  page: number;
  page_size: number;
}
