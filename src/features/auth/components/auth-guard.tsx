"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useCurrentUser } from "../hooks";

interface AuthGuardProps {
  children: React.ReactNode;
  requireAdmin?: boolean;
}

export function AuthGuard({ children, requireAdmin = false }: AuthGuardProps) {
  const { data: user, isPending } = useCurrentUser();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (isPending) return;
    if (!user) {
      const next = pathname ? `?next=${encodeURIComponent(pathname)}` : "";
      router.replace(`/login${next}`);
      return;
    }
    if (requireAdmin && user.role !== "admin") {
      router.replace("/");
    }
  }, [isPending, user, requireAdmin, router, pathname]);

  if (isPending || !user || (requireAdmin && user.role !== "admin")) {
    return (
      <div className="mx-auto flex min-h-[50vh] max-w-4xl items-center justify-center px-6">
        <div className="h-6 w-32 animate-pulse rounded-md bg-muted" />
      </div>
    );
  }

  return <>{children}</>;
}
