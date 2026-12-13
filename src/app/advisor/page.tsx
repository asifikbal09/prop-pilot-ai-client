import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { AdvisorWorkspace } from "@/features/chat/components/advisor-workspace";

export const metadata: Metadata = {
  title: "Property Advisor — PropPilot AI",
  description:
    "Consult PropPilot AI for live Dhaka, Chattogram, and Sylhet listings, comparisons, and Bangladesh real estate policies.",
};

export default function AdvisorPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <AdvisorWorkspace />
    </div>
  );
}
