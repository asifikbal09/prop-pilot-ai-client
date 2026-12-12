import { Suspense } from "react";
import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { PropertiesCatalog } from "@/features/properties/components/properties-catalog";

export const metadata: Metadata = {
  title: "Residences — PropPilot AI",
  description:
    "Browse verified residential and commercial listings across Dhaka, Chattogram, and Sylhet.",
};

export default function PropertiesPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
            <div className="h-10 w-48 rounded bg-muted" />
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="aspect-[4/3] rounded-lg bg-muted" />
              ))}
            </div>
          </div>
        }
      >
        <PropertiesCatalog />
      </Suspense>
      <Footer />
    </div>
  );
}
