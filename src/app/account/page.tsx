import { Navbar } from "@/components/layout/navbar";
import { AccountPanel } from "@/features/auth/components/account-panel";
import { AuthGuard } from "@/features/auth/components/auth-guard";

export default function AccountPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <AuthGuard>
        <AccountPanel />
      </AuthGuard>
    </div>
  );
}
