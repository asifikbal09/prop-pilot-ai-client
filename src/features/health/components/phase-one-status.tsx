"use client";

import { motion } from "motion/react";
import { toast } from "sonner";
import {
  FiActivity,
  FiAlertCircle,
  FiBell,
  FiCheckCircle,
  FiDatabase,
  FiLayers,
  FiRefreshCw,
} from "react-icons/fi";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAppHealth, useDbHealth } from "@/features/health/hooks";
import { API_BASE_URL } from "@/lib/api/config";
import { formatBdtCompact, formatSqft } from "@/lib/format/currency";

export function PhaseOneStatus() {
  const appHealth = useAppHealth();
  const dbHealth = useDbHealth();

  const handleRefresh = async () => {
    const [appRes, dbRes] = await Promise.all([
      appHealth.refetch(),
      dbHealth.refetch(),
    ]);

    if (appRes.isError || dbRes.isError) {
      toast.error("Backend unreachable", {
        description:
          appRes.error?.message ||
          dbRes.error?.message ||
          `Ensure FastAPI is running at ${API_BASE_URL}`,
      });
      return;
    }

    toast.success("Backend connected", {
      description: `${appRes.data?.app ?? "PropPilot AI"} & PostgreSQL are healthy.`,
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top Luxury Bar */}
      <header className="sticky top-0 z-30 border-b border-border/70 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-emerald-deep text-gold ring-1 ring-gold/40">
              <FiLayers className="size-5" />
            </div>
            <div>
              <p className="font-heading text-2xl font-semibold tracking-wide leading-none">
                PropPilot <span className="text-gold">AI</span>
              </p>
              <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                Bangladesh Real Estate
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Badge
              variant="outline"
              className="hidden border-gold/40 text-xs sm:inline-flex"
            >
              Phase 1 · Foundation
            </Badge>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-14">
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mb-12 rounded-2xl bg-emerald-deep px-8 py-12 text-[#f9f5ef] shadow-xl ring-1 ring-gold/25 sm:px-12"
        >
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.28em] text-gold">
            System Verification · Step 1
          </p>
          <h1 className="font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
            Exclusive Properties, Powered by Grounded AI.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#f9f5ef]/80 sm:text-base">
            Foundation check for Next.js App Router, Tailwind v4 luxury tokens
            (light &amp; dark mode), shadcn/ui, Motion, React Icons, Sonner
            toasts, and TanStack Query connected to your FastAPI server at{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-gold">
              {API_BASE_URL}
            </code>
            .
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button
              onClick={handleRefresh}
              disabled={appHealth.isFetching || dbHealth.isFetching}
              className="bg-gold text-emerald-deep hover:bg-gold/90"
            >
              <FiRefreshCw
                className={`mr-2 size-4 ${
                  appHealth.isFetching || dbHealth.isFetching
                    ? "animate-spin"
                    : ""
                }`}
              />
              Check Backend Health
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() =>
                toast.success("Sonner toast works!", {
                  description:
                    "Luxury notifications are wired for both light and dark themes.",
                })
              }
              className="border-gold/40 bg-transparent text-[#f9f5ef] hover:bg-white/10 hover:text-[#f9f5ef]"
            >
              <FiBell className="mr-2 size-4 text-gold" />
              Test Success Toast
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() =>
                toast.error("Sample validation error", {
                  description: "min_price cannot be greater than max_price",
                })
              }
              className="border-white/20 bg-transparent text-[#f9f5ef]/85 hover:bg-white/10 hover:text-[#f9f5ef]"
            >
              <FiAlertCircle className="mr-2 size-4" />
              Test Error Toast
            </Button>
          </div>
        </motion.section>

        <div className="grid gap-6 md:grid-cols-3">
          {/* API Health Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08 }}
          >
            <Card className="h-full border-border/80">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="font-heading text-xl">
                  FastAPI Server
                </CardTitle>
                <FiActivity className="size-5 text-gold" />
              </CardHeader>
              <CardDescription className="px-6 text-xs font-mono">
                GET /api/v1/health
              </CardDescription>
              <CardContent className="pt-4">
                {appHealth.isPending ? (
                  <p className="text-sm text-muted-foreground">
                    Checking server...
                  </p>
                ) : appHealth.isError ? (
                  <div className="space-y-2">
                    <Badge variant="destructive" className="gap-1">
                      <FiAlertCircle className="size-3.5" /> Offline / CORS
                    </Badge>
                    <p className="text-xs text-muted-foreground">
                      {appHealth.error.message}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Badge className="gap-1 bg-emerald-700 text-white hover:bg-emerald-700">
                      <FiCheckCircle className="size-3.5" />{" "}
                      {appHealth.data.status.toUpperCase()}
                    </Badge>
                    <p className="text-sm font-medium">{appHealth.data.app}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Database & pgvector Health Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.16 }}
          >
            <Card className="h-full border-border/80">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="font-heading text-xl">
                  PostgreSQL &amp; pgvector
                </CardTitle>
                <FiDatabase className="size-5 text-gold" />
              </CardHeader>
              <CardDescription className="px-6 text-xs font-mono">
                GET /api/v1/health/db
              </CardDescription>
              <CardContent className="pt-4">
                {dbHealth.isPending ? (
                  <p className="text-sm text-muted-foreground">
                    Checking database...
                  </p>
                ) : dbHealth.isError ? (
                  <div className="space-y-2">
                    <Badge variant="destructive" className="gap-1">
                      <FiAlertCircle className="size-3.5" /> Unavailable
                    </Badge>
                    <p className="text-xs text-muted-foreground">
                      {dbHealth.error.message}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="flex flex-wrap gap-2">
                      <Badge className="gap-1 bg-emerald-700 text-white hover:bg-emerald-700">
                        <FiCheckCircle className="size-3.5" />{" "}
                        {dbHealth.data.database.toUpperCase()}
                      </Badge>
                      <Badge variant="outline" className="border-gold/50">
                        pgvector: {dbHealth.data.has_vector ? "Ready" : "Off"}
                      </Badge>
                    </div>
                    <p className="line-clamp-2 text-xs text-muted-foreground">
                      {dbHealth.data.version}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* BD Currency & Typography Preview Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.24 }}
          >
            <Card className="h-full border-border/80">
              <CardHeader className="pb-2">
                <CardTitle className="font-heading text-xl">
                  BDT Formatters &amp; Tokens
                </CardTitle>
                <CardDescription className="text-xs">
                  Bangladesh real-estate currency &amp; size helpers
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-2 pt-2 text-sm">
                <div className="flex items-center justify-between border-b border-border/60 pb-1.5">
                  <span className="text-muted-foreground">Gulshan Sale</span>
                  <span className="font-semibold tabular-nums">
                    {formatBdtCompact(28000000, { listingType: "sale" })}
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-border/60 pb-1.5">
                  <span className="text-muted-foreground">Uttara Apartment</span>
                  <span className="font-semibold tabular-nums">
                    {formatBdtCompact(8500000, { listingType: "sale" })}
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-border/60 pb-1.5">
                  <span className="text-muted-foreground">Dhanmondi Rent</span>
                  <span className="font-semibold tabular-nums">
                    {formatBdtCompact(45000, { listingType: "rent" })}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Floor Area</span>
                  <span className="font-semibold tabular-nums">
                    {formatSqft(2150)}
                  </span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
