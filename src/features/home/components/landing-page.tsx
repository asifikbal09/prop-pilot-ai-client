"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useScroll, useTransform } from "motion/react";
import { FiArrowUpRight, FiRefreshCw, FiSearch } from "react-icons/fi";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import {
  ArchitecturalReveal,
  BrassRule,
  ExpandingStage,
  EXPO_OUT,
  GalleryRise,
  MaskedHeadline,
} from "@/components/motion/editorial-motion";
import { Button, buttonVariants } from "@/components/ui/button";
import { useCurrentUser } from "@/features/auth/hooks";
import { PropertyCard } from "@/features/properties/components/property-card";
import { useProperties } from "@/features/properties/hooks";
import { cn } from "@/lib/utils";

const CITIES = ["All", "Dhaka", "Chattogram", "Sylhet"] as const;
type CityFilter = (typeof CITIES)[number];

const SEARCH_BUDGETS = [
  { label: "Any budget", value: "" },
  { label: "Up to ৳1.5 Cr", value: "15000000" },
  { label: "Up to ৳2.5 Cr", value: "25000000" },
  { label: "Up to ৳4 Cr", value: "40000000" },
  { label: "Up to ৳6 Cr", value: "60000000" },
] as const;

const ADVISOR_PROMPTS = [
  "3-bed flats in Dhanmondi under ৳2.5 Cr",
  "Compare Bashundhara R/A and Uttara",
  "DBH home loan EMI & RAJUK rules",
] as const;

const CITY_CARDS = [
  {
    city: "Dhaka",
    areas: "Gulshan · Banani · Dhanmondi",
    image: "/images/hero-residence.jpg",
    alt: "Contemporary travertine luxury tower in Dhaka at dusk",
  },
  {
    city: "Chattogram",
    areas: "Khulshi · Nasirabad · Agrabad",
    image: "/images/interior-living.jpg",
    alt: "Sunlit travertine and teak luxury living room",
  },
  {
    city: "Sylhet",
    areas: "Zindabazar · Uposhohor",
    image: "/images/courtyard-twilight.jpg",
    alt: "Twilight botanical courtyard and reflection pool",
  },
] as const;

const SELECT_CLASS =
  "h-10 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none transition-[border-color,box-shadow] focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50";

export function LandingPage() {
  const router = useRouter();
  const { data: user } = useCurrentUser();

  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(heroScroll, [0, 1], ["0%", "16%"]);
  const heroScale = useTransform(heroScroll, [0, 1], [1.02, 1.1]);

  const [city, setCity] = useState<CityFilter>("All");
  const [searchCity, setSearchCity] = useState("");
  const [searchListingType, setSearchListingType] = useState("");
  const [searchPropertyType, setSearchPropertyType] = useState("");
  const [searchMaxPrice, setSearchMaxPrice] = useState("");

  const propertiesQuery = useProperties({
    city: city === "All" ? undefined : city,
    page_size: 5,
    sort: "newest",
  });

  const properties = propertiesQuery.data?.items ?? [];

  const handleQuickSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchCity) params.set("city", searchCity);
    if (searchListingType) params.set("listing_type", searchListingType);
    if (searchPropertyType) params.set("property_type", searchPropertyType);
    if (searchMaxPrice) params.set("max_price", searchMaxPrice);
    const qs = params.toString();
    router.push(qs ? `/properties?${qs}` : "/properties");
  };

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
        {/* 1. Full-bleed architectural hero with scroll parallax & masked type */}
        <section
          ref={heroRef}
          className="relative flex min-h-[92svh] items-center overflow-hidden bg-emerald-deep"
        >
          <motion.div
            style={{ y: heroY, scale: heroScale }}
            initial={{ scale: 1.09, opacity: 0.7 }}
            animate={{ scale: 1.02, opacity: 1 }}
            transition={{ duration: 1.15, ease: EXPO_OUT }}
            className="pointer-events-none absolute inset-0 will-change-transform"
          >
            <Image
              src="/images/hero-residence.jpg"
              alt="Contemporary travertine and teak luxury residential tower at dusk in Dhaka"
              fill
              priority
              sizes="100vw"
              className="object-cover object-right"
            />
          </motion.div>
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(95deg, rgba(9, 34, 28, 0.84) 0%, rgba(9, 34, 28, 0.48) 46%, rgba(9, 34, 28, 0.1) 100%)",
            }}
          />

          <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 pt-32 lg:px-10">
            <div className="max-w-xl space-y-6">
              <BrassRule immediate className="w-12" />
              <MaskedHeadline
                as="h1"
                immediate
                delay={0.08}
                text="Residences built for the quiet side of Dhaka"
                className="font-heading text-5xl font-normal leading-[1.03] tracking-[-0.025em] text-[#f9f5ef] sm:text-6xl lg:text-[72px]"
              />
              <motion.p
                initial={{ opacity: 0.001, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.36, ease: EXPO_OUT }}
                className="max-w-sm text-base text-[#f9f5ef]/80 sm:text-lg"
              >
                Dhaka, Chattogram, and Sylhet — verified BDT listings.
              </motion.p>
              <motion.div
                initial={{ opacity: 0.001, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.46, ease: EXPO_OUT }}
                className="flex flex-wrap items-center gap-4 pt-2"
              >
                <Link
                  href="/properties"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "h-12 bg-[#f9f5ef] px-6 text-sm font-medium text-emerald-deep hover:bg-[#f9f5ef]/90",
                  )}
                >
                  Explore residences
                </Link>
                <Link
                  href="/advisor"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "h-12 border-white/25 bg-white/5 px-6 text-sm font-normal text-[#f9f5ef] hover:bg-white/15 hover:text-[#f9f5ef]",
                  )}
                >
                  Ask AI advisor
                </Link>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 2. Quick search bar */}
        <section
          aria-label="Quick property search"
          className="border-b border-border bg-card"
        >
          <div className="mx-auto max-w-7xl px-6 py-5 lg:px-10">
            <form
              onSubmit={handleQuickSearch}
              className="grid gap-3 sm:grid-cols-2 lg:grid-cols-12"
            >
              <div className="lg:col-span-3">
                <select
                  aria-label="City"
                  value={searchCity}
                  onChange={(e) => setSearchCity(e.target.value)}
                  className={SELECT_CLASS}
                >
                  <option value="">All cities</option>
                  <option value="Dhaka">Dhaka</option>
                  <option value="Chattogram">Chattogram</option>
                  <option value="Sylhet">Sylhet</option>
                </select>
              </div>

              <div className="lg:col-span-2">
                <select
                  aria-label="Purpose"
                  value={searchListingType}
                  onChange={(e) => setSearchListingType(e.target.value)}
                  className={SELECT_CLASS}
                >
                  <option value="">Buy or rent</option>
                  <option value="sale">For sale</option>
                  <option value="rent">For rent</option>
                </select>
              </div>

              <div className="lg:col-span-2">
                <select
                  aria-label="Property type"
                  value={searchPropertyType}
                  onChange={(e) => setSearchPropertyType(e.target.value)}
                  className={SELECT_CLASS}
                >
                  <option value="">All types</option>
                  <option value="apartment">Apartment</option>
                  <option value="house">House</option>
                  <option value="commercial">Commercial</option>
                  <option value="land">Land</option>
                </select>
              </div>

              <div className="lg:col-span-3">
                <select
                  aria-label="Maximum budget"
                  value={searchMaxPrice}
                  onChange={(e) => setSearchMaxPrice(e.target.value)}
                  className={SELECT_CLASS}
                >
                  {SEARCH_BUDGETS.map((b) => (
                    <option key={b.label} value={b.value}>
                      {b.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="lg:col-span-2">
                <Button type="submit" className="h-10 w-full gap-2">
                  <FiSearch className="size-4" />
                  <span>Find homes</span>
                </Button>
              </div>
            </form>
          </div>
        </section>

        {/* 3. Selected residences — live from FastAPI */}
        <section
          id="residences"
          className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24"
        >
          <div className="mb-10 flex flex-col justify-between gap-6 border-b border-border pb-6 md:flex-row md:items-end">
            <div className="space-y-3">
              <BrassRule />
              <MaskedHeadline
                as="h2"
                text="Selected residences"
                className="font-heading text-4xl font-normal tracking-[-0.02em] text-foreground sm:text-5xl"
              />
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
              <p className="text-sm text-muted-foreground">
                Could not load live listings from port 8002.
              </p>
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
            </div>
          ) : (
            <>
              <div className="grid gap-x-8 gap-y-12 md:grid-cols-3">
                {properties.map((property, index) => (
                  <GalleryRise
                    key={property.id}
                    delay={Math.min(index * 0.06, 0.24)}
                    className={cn(
                      index === 0 && properties.length >= 2 && "md:col-span-2",
                    )}
                  >
                    <PropertyCard
                      property={property}
                      featured={index === 0 && properties.length >= 2}
                    />
                  </GalleryRise>
                ))}
              </div>
              <div className="mt-10 flex justify-end">
                <Link
                  href={
                    city === "All"
                      ? "/properties"
                      : `/properties?city=${encodeURIComponent(city)}`
                  }
                  className={buttonVariants({ variant: "outline" })}
                >
                  {city === "All"
                    ? "View all residences"
                    : `View all in ${city}`}
                </Link>
              </div>
            </>
          )}
        </section>

        {/* 4. Architectural Interior Split — AI Property Advisor */}
        <section className="border-y border-gold/15 bg-emerald-deep text-[#f9f5ef]">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-12 lg:items-center lg:px-10 lg:py-24">
            <div className="space-y-6 lg:col-span-5">
              <BrassRule />
              <MaskedHeadline
                as="h2"
                text="Ask before you visit"
                className="font-heading text-4xl font-normal leading-tight tracking-[-0.02em] text-[#f9f5ef] sm:text-5xl"
              />
              <GalleryRise delay={0.12}>
                <p className="text-sm leading-relaxed text-[#f9f5ef]/75">
                  English, Bangla, or Banglish — grounded in live BDT listings
                  and RAJUK policy records.
                </p>
              </GalleryRise>

              <GalleryRise delay={0.18}>
                <div className="divide-y divide-white/10 border-y border-white/10">
                  {ADVISOR_PROMPTS.map((prompt) => (
                    <Link
                      key={prompt}
                      href="/advisor"
                      className="group flex items-center justify-between gap-4 py-3.5 text-sm text-[#f9f5ef]/85 transition-colors hover:text-[#f9f5ef]"
                    >
                      <span>{prompt}</span>
                      <FiArrowUpRight className="size-4 shrink-0 text-gold transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                  ))}
                </div>
              </GalleryRise>

              <GalleryRise delay={0.24}>
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <Link
                    href="/advisor"
                    className={cn(
                      buttonVariants({ size: "lg" }),
                      "h-11 bg-[#f9f5ef] px-6 text-sm font-medium text-emerald-deep hover:bg-[#f9f5ef]/90",
                    )}
                  >
                    Open advisor
                  </Link>
                  <Link
                    href="/knowledge"
                    className="text-sm text-[#f9f5ef]/80 underline underline-offset-4 transition-colors hover:text-[#f9f5ef]"
                  >
                    Property guides
                  </Link>
                </div>
              </GalleryRise>
            </div>

            <div className="lg:col-span-7">
              <ArchitecturalReveal
                src="/images/interior-living.jpg"
                alt="Double-height Gulshan luxury living room in honed travertine and teak"
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="aspect-[4/3] w-full"
              />
            </div>
          </div>
        </section>

        {/* 5. Visual city gallery (Dhaka, Chattogram, Sylhet) */}
        <section
          id="cities"
          className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24"
        >
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-3">
              <BrassRule />
              <MaskedHeadline
                as="h2"
                text="Three cities"
                className="font-heading text-4xl font-normal tracking-[-0.02em] text-foreground sm:text-5xl"
              />
            </div>

            <Link
              href="/knowledge"
              className="text-sm text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
            >
              RAJUK &amp; EMI guides
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {CITY_CARDS.map((card, index) => (
              <motion.div
                key={card.city}
                initial={{
                  opacity: 0.001,
                  clipPath: "inset(14% 0% 0% 0%)",
                }}
                whileInView={{
                  opacity: 1,
                  clipPath: "inset(0% 0% 0% 0%)",
                }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.85,
                  delay: index * 0.1,
                  ease: EXPO_OUT,
                }}
              >
                <Link
                  href={`/properties?city=${encodeURIComponent(card.city)}`}
                  className="group relative block aspect-[3/4] overflow-hidden rounded-xl bg-muted"
                >
                  <motion.div
                    initial={{ scale: 1.12 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 1.0,
                      delay: index * 0.1,
                      ease: EXPO_OUT,
                    }}
                    className="relative h-full w-full will-change-transform"
                  >
                    <Image
                      src={card.image}
                      alt={card.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    />
                  </motion.div>
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(9, 34, 28, 0.04) 40%, rgba(9, 34, 28, 0.82) 100%)",
                    }}
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-6 text-[#f9f5ef]">
                    <div>
                      <h3 className="font-heading text-3xl font-normal leading-none">
                        {card.city}
                      </h3>
                      <p className="mt-2 text-xs text-[#f9f5ef]/75">
                        {card.areas}
                      </p>
                    </div>
                    <FiArrowUpRight className="size-5 shrink-0 text-gold transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 6. Scroll-driven expanding twilight stage */}
        <ExpandingStage
          src="/images/courtyard-twilight.jpg"
          alt="Rooftop botanical courtyard and reflection pool at twilight"
        >
          <div className="max-w-lg space-y-5">
            <BrassRule />
            <MaskedHeadline
              as="h2"
              text="Shortlist your next address"
              className="font-heading text-4xl font-normal leading-tight tracking-[-0.02em] text-[#f9f5ef] sm:text-5xl"
            />
            <GalleryRise delay={0.14}>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/properties"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "h-11 bg-[#f9f5ef] px-6 text-sm font-medium text-emerald-deep hover:bg-[#f9f5ef]/90",
                  )}
                >
                  Browse residences
                </Link>
                <Link
                  href={user ? "/account#inquiries" : "/register"}
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "h-11 border-white/25 bg-white/5 px-6 text-sm font-normal text-[#f9f5ef] hover:bg-white/15 hover:text-[#f9f5ef]",
                  )}
                >
                  {user ? "My inquiries" : "Create account"}
                </Link>
              </div>
            </GalleryRise>
          </div>
        </ExpandingStage>
      </main>

      <Footer />
    </div>
  );
}
