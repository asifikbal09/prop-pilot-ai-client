import { AuthShell } from "@/features/auth/components/auth-shell";
import { RegisterForm } from "@/features/auth/components/register-form";

export default function RegisterPage() {
  return (
    <AuthShell
      title="Create account"
      subtitle="Start browsing verified listings and talking with PropPilot"
    >
      <RegisterForm />
    </AuthShell>
  );
}
