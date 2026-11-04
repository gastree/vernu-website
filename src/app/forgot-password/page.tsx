import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthCard } from "@/components/auth/AuthCard";
import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm";

export const metadata: Metadata = { title: "Reset your password", robots: { index: false } };

export default function ForgotPasswordPage() {
  return (
    <AuthCard title="Forgot your password?" subtitle="Enter your email and we'll help you reset it.">
      <Suspense fallback={<div className="h-[16rem]" aria-hidden />}>
        <ForgotPasswordForm />
      </Suspense>
    </AuthCard>
  );
}
