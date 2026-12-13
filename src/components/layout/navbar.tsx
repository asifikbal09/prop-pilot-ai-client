"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiLogOut, FiMenu, FiShield, FiUser } from "react-icons/fi";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button, buttonVariants } from "@/components/ui/button";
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

  useEffect(() => {
    if (!overlay) return;
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [overlay]);

  const overHero = overlay && !scrolled;

  return (
    <header
      className={cn(
        "z-30 w-full transition-[background-color,border-color,color] duration-200",
        overlay ? "fixed top-0 left-0 right-0" : "sticky top-0",
        overHero
          ? "border-b border-white/10 bg-transparent text-[#f9f5ef]"
          : "border-b border-border/80 bg-background/95 text-foreground backdrop-blur-md",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-6 lg:px-10">
        <div className="flex items-center gap-10">
          <Link
            href="/"
            className={cn(
              "flex items-baseline gap-1.5 font-heading text-2xl font-medium tracking-tight transition-colors",
              overHero ? "text-[#f9f5ef]" : "text-foreground",
            )}
          >
            <span>PropPilot</span>
            <span className="size-1.5 rounded-full bg-gold" aria-hidden />
          </Link>

          <nav className="hidden items-center gap-7 text-sm md:flex">
            <Link
              href="/properties"
              className={cn(
                "transition-colors",
                pathname.startsWith("/properties")
                  ? overHero
                    ? "font-medium text-[#f9f5ef]"
                    : "font-medium text-foreground"
                  : overHero
                    ? "text-[#f9f5ef]/80 hover:text-[#f9f5ef]"
                    : "text-muted-foreground hover:text-foreground",
              )}
            >
              Residences
            </Link>
            <Link
              href="/advisor"
              className={cn(
                "transition-colors",
                pathname.startsWith("/advisor")
                  ? overHero
                    ? "font-medium text-[#f9f5ef]"
                    : "font-medium text-foreground"
                  : overHero
                    ? "text-[#f9f5ef]/80 hover:text-[#f9f5ef]"
                    : "text-muted-foreground hover:text-foreground",
              )}
            >
              Advisor
            </Link>
            <Link
              href="/knowledge"
              className={cn(
                "transition-colors",
                pathname.startsWith("/knowledge")
                  ? overHero
                    ? "font-medium text-[#f9f5ef]"
                    : "font-medium text-foreground"
                  : overHero
                    ? "text-[#f9f5ef]/80 hover:text-[#f9f5ef]"
                    : "text-muted-foreground hover:text-foreground",
              )}
            >
              Guides
            </Link>
            {user && (
              <Link
                href="/account"
                className={cn(
                  "transition-colors",
                  pathname === "/account"
                    ? "font-medium text-foreground"
                    : overHero
                      ? "text-[#f9f5ef]/80 hover:text-[#f9f5ef]"
                      : "text-muted-foreground hover:text-foreground",
                )}
              >
                Account
              </Link>
            )}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle
            className={cn(
              overHero &&
                "border-white/20 bg-white/5 text-[#f9f5ef] hover:bg-white/15 hover:text-[#f9f5ef]",
            )}
          />

          {/* Mobile navigation menu */}
          <div className="md:hidden">
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    variant="outline"
                    size="icon"
                    aria-label="Open navigation menu"
                    className={cn(
                      overHero &&
                        "border-white/20 bg-white/5 text-[#f9f5ef] hover:bg-white/15 hover:text-[#f9f5ef]",
                    )}
                  />
                }
              >
                <FiMenu className="size-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-44">
                <DropdownMenuItem render={<Link href="/properties" />}>
                  Residences
                </DropdownMenuItem>
                <DropdownMenuItem render={<Link href="/advisor" />}>
                  Advisor
                </DropdownMenuItem>
                <DropdownMenuItem render={<Link href="/knowledge" />}>
                  Guides
                </DropdownMenuItem>
                {user && (
                  <DropdownMenuItem render={<Link href="/account" />}>
                    Account
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {isPending ? (
            <div className="h-9 w-24 rounded-md bg-current/10" />
          ) : user ? (
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    variant="outline"
                    className={cn(
                      "h-9 gap-2.5 px-2.5 font-normal",
                      overHero &&
                        "border-white/20 bg-white/5 text-[#f9f5ef] hover:bg-white/15 hover:text-[#f9f5ef]",
                    )}
                  />
                }
              >
                <span className="flex size-6 items-center justify-center rounded-full bg-emerald-deep text-xs font-medium text-gold ring-1 ring-gold/30">
                  {getInitials(user.full_name) || "U"}
                </span>
                <span className="hidden max-w-32 truncate text-sm sm:inline">
                  {user.full_name}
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
                    <Link href="/account" className="flex items-center gap-2" />
                  }
                >
                  <FiUser className="size-4 text-muted-foreground" />
                  <span>Account settings</span>
                </DropdownMenuItem>
                {user.role === "admin" && (
                  <DropdownMenuItem
                    render={
                      <Link href="/admin" className="flex items-center gap-2" />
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
            <div className="flex items-center gap-5">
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
                  "h-9 px-4",
                  overHero &&
                    "bg-[#f9f5ef] text-emerald-deep hover:bg-[#f9f5ef]/90",
                )}
              >
                Create account
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
