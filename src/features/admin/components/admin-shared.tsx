"use client";

import { FiChevronLeft, FiChevronRight, FiRefreshCw } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import type { LeadTier } from "@/features/leads/types";

export const ADMIN_SELECT_CLASS =
  "h-9 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none transition-[border-color,box-shadow] focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50";

export const ADMIN_TEXTAREA_CLASS =
  "w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground outline-none transition-[border-color,box-shadow] placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50";

export const LEAD_TIER_CLASS: Record<LeadTier, string> = {
  hot: "border-gold/60 bg-gold/15 text-foreground",
  warm: "border-border bg-secondary text-secondary-foreground",
  cold: "border-border text-muted-foreground",
};

interface AdminErrorBannerProps {
  message: string;
  onRetry: () => void;
}

export function AdminErrorBanner({ message, onRetry }: AdminErrorBannerProps) {
  return (
    <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-border bg-card p-6 sm:flex-row sm:items-center">
      <div className="space-y-1">
        <p className="text-sm font-medium text-foreground">
          Could not load records
        </p>
        <p className="text-xs text-muted-foreground">{message}</p>
      </div>
      <Button variant="outline" size="sm" onClick={onRetry} className="gap-1.5">
        <FiRefreshCw className="size-3.5" />
        Retry
      </Button>
    </div>
  );
}

interface AdminPaginationProps {
  page: number;
  total: number;
  pageSize: number;
  onPageChange: (nextPage: number) => void;
}

export function AdminPagination({
  page,
  total,
  pageSize,
  onPageChange,
}: AdminPaginationProps) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  if (totalPages <= 1) return null;

  return (
    <nav
      aria-label="Pagination"
      className="flex items-center justify-between border-t border-border pt-4"
    >
      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        className="gap-1.5"
      >
        <FiChevronLeft className="size-4" />
        Previous
      </Button>
      <span className="text-xs tabular-nums text-muted-foreground">
        Page {page} of {totalPages}
      </span>
      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
        className="gap-1.5"
      >
        Next
        <FiChevronRight className="size-4" />
      </Button>
    </nav>
  );
}
