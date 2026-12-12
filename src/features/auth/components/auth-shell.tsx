"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ThemeToggle } from "@/components/layout/theme-toggle";

interface AuthShellProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

export function AuthShell({ title, subtitle, children }: AuthShellProps) {
  return (
    <div className="grid min-h-screen lg:grid-cols-12">
      {/* Left architectural photograph panel */}
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-emerald-deep p-12 text-[#f9f5ef] lg:col-span-5 lg:flex">
        <Image
          src="/images/hero-residence.jpg"
          alt="PropPilot contemporary residential architecture in Dhaka"
          fill
          priority
          sizes="42vw"
          className="object-cover object-right"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(9, 34, 28, 0.55) 0%, rgba(9, 34, 28, 0.35) 45%, rgba(9, 34, 28, 0.88) 100%)",
          }}
        />

        <Link
          href="/"
          className="relative z-10 inline-flex items-baseline gap-1.5 font-heading text-2xl font-medium tracking-tight text-[#f9f5ef]"
        >
          <span>PropPilot</span>
          <span className="size-1.5 rounded-full bg-gold" aria-hidden />
        </Link>

        <div className="relative z-10 max-w-md space-y-5">
          <div className="h-px w-12 bg-gold" />
          <p className="font-heading text-4xl font-normal leading-tight text-[#f9f5ef]">
            Curated residences across Dhaka, Chattogram, and Sylhet
          </p>
          <p className="text-sm leading-relaxed text-[#f9f5ef]/75">
            Save inquiries, compare verified BDT listings, and consult your
            property advisor in English, Bangla, or Banglish.
          </p>
        </div>

        <p className="relative z-10 text-xs text-[#f9f5ef]/55">
          PropPilot Real Estate, Bangladesh
        </p>
      </aside>

      {/* Right form surface */}
      <div className="flex flex-col justify-between bg-background px-6 py-8 sm:px-12 lg:col-span-7">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-baseline gap-1.5 font-heading text-2xl font-medium text-foreground lg:invisible"
          >
            <span>PropPilot</span>
            <span className="size-1.5 rounded-full bg-gold" aria-hidden />
          </Link>
          <ThemeToggle />
        </div>

        <motion.main
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
          className="mx-auto my-12 w-full max-w-md"
        >
          <div className="mb-8 space-y-2">
            <h1 className="font-heading text-4xl font-normal tracking-tight text-foreground">
              {title}
            </h1>
            <p className="text-sm text-muted-foreground">{subtitle}</p>
          </div>

          {children}
        </motion.main>

        <div className="text-center text-xs text-muted-foreground lg:text-left">
          Protected with Argon2 password hashing and JWT sessions
        </div>
      </div>
    </div>
  );
}
