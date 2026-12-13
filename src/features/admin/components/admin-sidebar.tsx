"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FiBookOpen,
  FiGrid,
  FiHome,
  FiMail,
  FiUsers,
} from "react-icons/fi";
import { cn } from "@/lib/utils";

const ADMIN_LINKS = [
  { href: "/admin", label: "Overview", icon: FiGrid, exact: true },
  { href: "/admin/properties", label: "Properties", icon: FiHome, exact: false },
  { href: "/admin/leads", label: "Leads", icon: FiUsers, exact: false },
  { href: "/admin/followups", label: "Follow-ups", icon: FiMail, exact: false },
  {
    href: "/admin/knowledge",
    label: "Knowledge",
    icon: FiBookOpen,
    exact: false,
  },
] as const;

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="border-b border-border bg-card/50 lg:w-60 lg:shrink-0 lg:border-b-0 lg:border-r">
      <nav
        aria-label="Admin navigation"
        className="flex gap-1 overflow-x-auto px-4 py-3 lg:flex-col lg:px-3 lg:py-5"
      >
        {ADMIN_LINKS.map((item) => {
          const active = item.exact
            ? pathname === item.href
            : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex h-9 shrink-0 items-center gap-2.5 rounded-md px-3 text-sm transition-colors",
                active
                  ? "bg-secondary font-medium text-foreground"
                  : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
              )}
            >
              <Icon className="size-4 shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
