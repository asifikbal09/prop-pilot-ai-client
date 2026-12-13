import type { Metadata } from "next";
import { AdminOverview } from "@/features/admin/components/admin-overview";

export const metadata: Metadata = {
  title: "Admin Overview — PropPilot AI",
};

export default function AdminOverviewPage() {
  return <AdminOverview />;
}
