import type { Metadata } from "next";
import { AdminFollowups } from "@/features/admin/components/admin-followups";

export const metadata: Metadata = {
  title: "Admin Follow-ups — PropPilot AI",
};

export default function AdminFollowupsPage() {
  return <AdminFollowups />;
}
