import { Suspense } from "react";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { PropertyDetail } from "@/features/properties/components/property-detail";

export default function PropertyDetailPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Suspense fallback={<div className="h-16 border-b border-border/80" />}>
        <Navbar />
      </Suspense>
      <Suspense
        fallback={
          <main
            id="main-content"
            className="mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:py-16"
          >
            <div className="h-5 w-32 rounded bg-muted" />
            <div className="mt-6 h-12 w-2/3 rounded bg-muted" />
            <div className="mt-8 aspect-[16/9] w-full rounded-xl bg-muted" />
          </main>
        }
      >
        <PropertyDetail />
      </Suspense>
      <Footer />
    </div>
  );
}
