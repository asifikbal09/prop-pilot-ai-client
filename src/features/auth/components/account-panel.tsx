"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "motion/react";
import { useForm } from "react-hook-form";
import { FiLogOut } from "react-icons/fi";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { MyInquiriesSection } from "@/features/leads/components/my-inquiries-section";
import {
  useChangePassword,
  useCurrentUser,
  useLogout,
} from "../hooks";
import { passwordChangeSchema, type PasswordChangeValues } from "../schemas";

export function AccountPanel() {
  const { data: user } = useCurrentUser();
  const logout = useLogout();
  const changePasswordMutation = useChangePassword();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PasswordChangeValues>({
    resolver: zodResolver(passwordChangeSchema),
    defaultValues: {
      current_password: "",
      new_password: "",
      confirm_password: "",
    },
  });

  if (!user) return null;

  const onSubmit = (values: PasswordChangeValues) => {
    changePasswordMutation.mutate(
      {
        current_password: values.current_password,
        new_password: values.new_password,
      },
      { onSuccess: () => reset() },
    );
  };

  return (
    <motion.main
      id="main-content"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
      className="mx-auto max-w-4xl px-6 py-12"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-heading text-4xl font-normal tracking-tight">
            Account
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage your profile details and password
          </p>
        </div>

        <Button variant="outline" onClick={logout} className="gap-2">
          <FiLogOut className="size-4" />
          Sign out
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-12">
        {/* Profile summary */}
        <Card className="md:col-span-5">
          <CardHeader>
            <CardTitle className="font-heading text-2xl font-normal">
              Profile
            </CardTitle>
            <CardDescription>Synced with your PropPilot account</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <div>
              <p className="text-xs text-muted-foreground">Full name</p>
              <p className="mt-1 font-medium text-foreground">
                {user.full_name}
              </p>
            </div>
            <Separator />
            <div>
              <p className="text-xs text-muted-foreground">Email</p>
              <p className="mt-1 font-medium text-foreground">{user.email}</p>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">Role</p>
                <p className="mt-1 capitalize font-medium text-foreground">
                  {user.role}
                </p>
              </div>
              <Badge variant="outline" className="border-gold/50 capitalize">
                {user.is_active ? "Active" : "Inactive"}
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Password change */}
        <Card className="md:col-span-7">
          <CardHeader>
            <CardTitle className="font-heading text-2xl font-normal">
              Update password
            </CardTitle>
            <CardDescription>
              Use at least 8 characters and a password you have not used before
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-4"
              noValidate
            >
              <div className="space-y-2">
                <Label htmlFor="current_password">Current password</Label>
                <Input
                  id="current_password"
                  type="password"
                  autoComplete="current-password"
                  aria-invalid={Boolean(errors.current_password)}
                  {...register("current_password")}
                />
                {errors.current_password && (
                  <p className="text-xs text-destructive">
                    {errors.current_password.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="new_password">New password</Label>
                <Input
                  id="new_password"
                  type="password"
                  autoComplete="new-password"
                  aria-invalid={Boolean(errors.new_password)}
                  {...register("new_password")}
                />
                {errors.new_password && (
                  <p className="text-xs text-destructive">
                    {errors.new_password.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirm_password">Confirm new password</Label>
                <Input
                  id="confirm_password"
                  type="password"
                  autoComplete="new-password"
                  aria-invalid={Boolean(errors.confirm_password)}
                  {...register("confirm_password")}
                />
                {errors.confirm_password && (
                  <p className="text-xs text-destructive">
                    {errors.confirm_password.message}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                disabled={changePasswordMutation.isPending}
              >
                {changePasswordMutation.isPending
                  ? "Updating..."
                  : "Update password"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

      <MyInquiriesSection />
    </motion.main>
  );
}
