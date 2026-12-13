import type { Metadata } from "next";
import { AdminKnowledge } from "@/features/admin/components/admin-knowledge";

export const metadata: Metadata = {
  title: "Admin Knowledge — PropPilot AI",
};

export default function AdminKnowledgePage() {
  return <AdminKnowledge />;
}
