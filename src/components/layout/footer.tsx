"use client";

import Link from "next/link";
import { useAppHealth, useDbHealth } from "@/features/health/hooks";

export function Footer() {
  const appHealth = useAppHealth();
  const dbHealth = useDbHealth();

  const isHealthy =
    appHealth.data?.status === "ok" && dbHealth.data?.database === "ok";
  const isChecking = appHealth.isPending || dbHealth.isPending;

  return (
    <footer className="border-t border-gold/15 bg-emerald-deep text-[#f9f5ef]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-baseline gap-1.5 font-heading text-3xl font-normal tracking-tight text-[#f9f5ef]"
            >
              <span>PropPilot</span>
              <span className="size-1.5 rounded-full bg-gold" aria-hidden />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-[#f9f5ef]/70">
              Verified residential and commercial listings across Dhaka,
              Chattogram, and Sylhet, backed by live BDT inventory and grounded
              advisory.
            </p>
          </div>

          <div className="space-y-3 md:col-span-3">
            <p className="text-sm font-medium text-gold">Explore</p>
            <ul className="space-y-2 text-sm text-[#f9f5ef]/75">
              <li>
                <Link
                  href="/properties"
                  className="transition-colors hover:text-[#f9f5ef]"
                >
                  All residences
                </Link>
              </li>
              <li>
                <Link
                  href="/advisor"
                  className="transition-colors hover:text-[#f9f5ef]"
                >
                  AI property advisor
                </Link>
              </li>
              <li>
                <Link
                  href="/knowledge"
                  className="transition-colors hover:text-[#f9f5ef]"
                >
                  Bangladesh property guides
                </Link>
              </li>
              <li>
                <Link
                  href="/login"
                  className="transition-colors hover:text-[#f9f5ef]"
                >
                  Sign in
                </Link>
              </li>
              <li>
                <Link
                  href="/register"
                  className="transition-colors hover:text-[#f9f5ef]"
                >
                  Create account
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3 md:col-span-4">
            <p className="text-sm font-medium text-gold">Dhaka office</p>
            <p className="text-sm leading-relaxed text-[#f9f5ef]/75">
              Gulshan Avenue, Dhaka 1212, Bangladesh
              <br />
              Sunday – Thursday, 9:30 AM – 6:30 PM
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#f9f5ef]/55">
          <p>© 2026 PropPilot AI</p>
          <div className="flex items-center gap-2">
            <span
              className={`size-2 rounded-full ${
                isChecking
                  ? "bg-gold/60"
                  : isHealthy
                    ? "bg-[#4cc38a]"
                    : "bg-[#e5484d]"
              }`}
              aria-hidden
            />
            <span>
              {isChecking
                ? "Checking inventory service"
                : isHealthy
                  ? `Live inventory connected${dbHealth.data?.has_vector ? " · Vector search ready" : ""}`
                  : "Inventory API offline"}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
