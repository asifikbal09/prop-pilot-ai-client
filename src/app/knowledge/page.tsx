import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { KnowledgeExplorer } from "@/features/knowledge/components/knowledge-explorer";

export const metadata: Metadata = {
  title: "Property Guides — PropPilot AI",
  description:
    "Bangladesh real estate policies, RAJUK regulations, registration costs, and home-loan EMI reference guides.",
};

export default function KnowledgePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <KnowledgeExplorer />
      <Footer />
    </div>
  );
}
