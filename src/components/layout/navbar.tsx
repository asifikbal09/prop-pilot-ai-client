"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { FiArrowUpRight, FiLogOut, FiShield, FiUser, FiX } from "react-icons/fi";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { EXPO_OUT } from "@/components/motion/editorial-motion";
import { buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useCurrentUser, useLogout } from "@/features/auth/hooks";
import { cn } from "@/lib/utils";

const PRIMARY_LINKS = [
  { href: "/properties", label: "Residences" },
  { href: "/advisor", label: "Advisor" },
  { href: "/knowledge", label: "Guides" },
] as const;

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function Navbar({ overlay = false }: { overlay?: boolean }) {
  const pathname = usePathname();
  const { data: user, isPending } = useCurrentUser();
  const logout = useLogout();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!overlay) return;
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [overlay]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const overHero = overlay && !scrolled;

  const navItems = [
    ...PRIMARY_LINKS,
    ...(user?.role === "admin"
      ? [{ href: "/admin", label: "Admin" } as const]
      : []),
  ];

  return (
    <>
      <header
        className={cn(
          "z-40 w-full transition-[background-color,border-color,color,height] duration-300",
          overlay ? "fixed top-0 left-0 right-0" : "sticky top-0",
          overHero
            ? "border-b border-transparent bg-gradient-to-b from-emerald-deep/65 to-transparent text-[#f9f5ef]"
            : "border-b border-border/80 bg-background/92 text-foreground backdrop-blur-md",
        )}
      >
        <div
          className={cn(
            "mx-auto grid max-w-7xl grid-cols-[1fr_auto] items-center gap-4 px-6 transition-[height] duration-300 md:grid-cols-[1fr_auto_1fr] lg:px-10",
            overHero ? "h-20" : "h-16",
          )}
        >
          {/* Left: Brand wordmark */}
          <div className="flex items-center">
            <Link
              href="/"
              className={cn(
                "inline-flex items-baseline gap-1.5 font-heading text-[26px] font-medium tracking-[-0.02em] transition-colors",
                overHero ? "text-[#f9f5ef]" : "text-foreground",
              )}
            >
              <span>PropPilot</span>
              <span className="size-1.5 rounded-full bg-gold" aria-hidden />
            </Link>
          </div>

          {/* Center: Editorial nav links with gliding brass underline */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {navItems.map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative py-1.5 text-sm transition-colors",
                    active
                      ? overHero
                        ? "font-medium text-[#f9f5ef]"
                        : "font-medium text-foreground"
                      : overHero
                        ? "text-[#f9f5ef]/75 hover:text-[#f9f5ef]"
                        : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <span>{item.label}</span>
                  {active && (
                    <motion.span
                      layoutId="nav-active-rule"
                      transition={{ duration: 0.35, ease: EXPO_OUT }}
                      className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-gold"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right: Quiet controls */}
          <div className="flex items-center justify-end gap-3">
            <ThemeToggle
              className={cn(
                "border-transparent bg-transparent shadow-none",
                overHero
                  ? "text-[#f9f5ef]/85 hover:bg-white/10 hover:text-[#f9f5ef]"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            />

            <span
              className={cn(
                "hidden h-4 w-px md:block",
                overHero ? "bg-white/20" : "bg-border",
              )}
              aria-hidden
            />

            {/* Desktop auth */}
            <div className="hidden items-center gap-4 md:flex">
              {isPending ? (
                <div className="h-9 w-24 rounded-full bg-current/10" />
              ) : user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger
                    render={
                      <button
                        type="button"
                        className={cn(
                          "inline-flex h-9 items-center gap-2.5 rounded-full py-1 pl-1 pr-3 text-sm transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
                          overHero
                            ? "bg-white/10 text-[#f9f5ef] hover:bg-white/15"
                            : "bg-secondary/70 text-foreground hover:bg-secondary",
                        )}
                      />
                    }
                  >
                    <span className="flex size-7 items-center justify-center rounded-full bg-emerald-deep text-xs font-medium text-gold ring-1 ring-gold/40">
                      {getInitials(user.full_name) || "U"}
                    </span>
                    <span className="max-w-28 truncate">
                      {user.full_name.split(" ")[0]}
                    </span>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuGroup>
                      <DropdownMenuLabel className="font-normal">
                        <div className="flex flex-col gap-0.5">
                          <span className="text-sm font-medium text-foreground">
                            {user.full_name}
                          </span>
                          <span className="truncate text-xs text-muted-foreground">
                            {user.email}
                          </span>
                        </div>
                      </DropdownMenuLabel>
                    </DropdownMenuGroup>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      render={
                        <Link
                          href="/account"
                          className="flex items-center gap-2"
                        />
                      }
                    >
                      <FiUser className="size-4 text-muted-foreground" />
                      <span>Account settings</span>
                    </DropdownMenuItem>
                    {user.role === "admin" && (
                      <DropdownMenuItem
                        render={
                          <Link
                            href="/admin"
                            className="flex items-center gap-2"
                          />
                        }
                      >
                        <FiShield className="size-4 text-muted-foreground" />
                        <span>Admin dashboard</span>
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      variant="destructive"
                      onClick={logout}
                      className="flex items-center gap-2"
                    >
                      <FiLogOut className="size-4" />
                      <span>Sign out</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <>
                  <Link
                    href="/login"
                    className={cn(
                      "text-sm transition-colors",
                      overHero
                        ? "text-[#f9f5ef]/85 hover:text-[#f9f5ef]"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    Sign in
                  </Link>
                  <Link
                    href="/register"
                    className={cn(
                      buttonVariants({ size: "sm" }),
                      "h-9 rounded-full px-4",
                      overHero &&
                        "bg-[#f9f5ef] text-emerald-deep hover:bg-[#f9f5ef]/90",
                    )}
                  >
                    Create account
                  </Link>
                </>
              )}
            </div>

            {/* Mobile architectural two-line menu trigger */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className={cn(
                "flex size-9 flex-col items-center justify-center gap-1.5 rounded-full transition-colors md:hidden",
                overHero
                  ? "text-[#f9f5ef] hover:bg-white/10"
                  : "text-foreground hover:bg-muted",
              )}
            >
              <span className="h-[1.5px] w-5 bg-current" />
              <span className="h-[1.5px] w-3.5 self-end mr-2 bg-gold" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen editorial mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-emerald-deep px-6 py-6 text-[#f9f5ef] md:hidden"
          >
            <div className="flex items-center justify-between">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-baseline gap-1.5 font-heading text-[26px] font-medium text-[#f9f5ef]"
              >
                <span>PropPilot</span>
                <span className="size-1.5 rounded-full bg-gold" aria-hidden />
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="flex size-10 items-center justify-center rounded-full border border-white/15 text-[#f9f5ef] transition-colors hover:bg-white/10"
              >
                <FiX className="size-5" />
              </button>
            </div>

            <nav
              aria-label="Mobile navigation"
              className="flex flex-col divide-y divide-white/10 border-y border-white/10"
            >
              {[
                { href: "/", label: "Home" },
                ...PRIMARY_LINKS,
                ...(user ? [{ href: "/account", label: "Account" }] : []),
                ...(user?.role === "admin"
                  ? [{ href: "/admin", label: "Admin dashboard" }]
                  : []),
              ].map((item, idx) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.04,
                    ease: EXPO_OUT,
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between py-4 font-heading text-3xl font-normal text-[#f9f5ef] transition-colors hover:text-gold"
                  >
                    <span>{item.label}</span>
                    <FiArrowUpRight className="size-5 text-gold/80" />
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="flex items-center justify-between gap-4 pt-4">
              {user ? (
                <>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-[#f9f5ef]">
                      {user.full_name}
                    </p>
                    <p className="truncate text-xs text-[#f9f5ef]/60">
                      {user.email}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      logout();
                    }}
                    className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full border border-white/20 px-4 text-sm text-[#f9f5ef] transition-colors hover:bg-white/10"
                  >
                    <FiLogOut className="size-4" />
                    <span>Sign out</span>
                  </button>
                </>
              ) : (
                <div className="flex w-full gap-3">
                  <Link
                    href="/login"
                    onClick={() => setMobileOpen(false)}
                    className="flex h-11 flex-1 items-center justify-center rounded-full border border-white/25 text-sm text-[#f9f5ef]"
                  >
                    Sign in
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setMobileOpen(false)}
                    className="flex h-11 flex-1 items-center justify-center rounded-full bg-[#f9f5ef] text-sm font-medium text-emerald-deep"
                  >
                    Create account
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
