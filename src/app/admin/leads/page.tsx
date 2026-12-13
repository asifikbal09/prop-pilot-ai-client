import type { Metadata } from "next";
import { AdminLeads } from "@/features/admin/components/admin-leads";

export const metadata: Metadata = {
  title: "Admin Leads — PropPilot AI",
};

export default function AdminLeadsPage() {
  return <AdminLeads />;
}
