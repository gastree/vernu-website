import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthCard } from "@/components/auth/AuthCard";
import { SignUpForm } from "@/components/auth/SignUpForm";
import { isGoogleEnabled } from "@/lib/google-oauth";

export const metadata: Metadata = { title: "Create account" };

export default function SignUpPage() {
  return (
    <AuthCard title="Create your account" subtitle="Faster checkout and early access to drops.">
      <Suspense fallback={<div className="h-[30rem]" aria-hidden />}>
        <SignUpForm googleEnabled={isGoogleEnabled()} />
      </Suspense>
    </AuthCard>
  );
}
