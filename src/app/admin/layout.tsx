import { Suspense } from "react";
import { Navbar } from "@/components/layout/navbar";
import { AdminSidebar } from "@/features/admin/components/admin-sidebar";
import { AuthGuard } from "@/features/auth/components/auth-guard";

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Suspense fallback={<div className="h-16 border-b border-border/80" />}>
        <Navbar />
      </Suspense>
      <AuthGuard requireAdmin>
        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col lg:flex-row">
          <Suspense
            fallback={
              <aside className="border-b border-border bg-card/50 lg:w-60 lg:shrink-0 lg:border-b-0 lg:border-r" />
            }
          >
            <AdminSidebar />
          </Suspense>
          <main
            id="main-content"
            className="min-w-0 flex-1 px-6 py-8 lg:px-10 lg:py-10"
          >
            {children}
          </main>
        </div>
      </AuthGuard>
    </div>
  );
}
