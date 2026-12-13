import type { Metadata } from "next";
import { AdminProperties } from "@/features/admin/components/admin-properties";

export const metadata: Metadata = {
  title: "Admin Properties — PropPilot AI",
};

export default function AdminPropertiesPage() {
  return <AdminProperties />;
}
