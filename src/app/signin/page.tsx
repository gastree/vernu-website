import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthCard } from "@/components/auth/AuthCard";
import { SignInForm } from "@/components/auth/SignInForm";
import { isGoogleEnabled } from "@/lib/google-oauth";

export const metadata: Metadata = { title: "Sign in" };

export default function SignInPage() {
  return (
    <AuthCard title="Welcome back" subtitle="Sign in to continue to Vernu.">
      <Suspense fallback={<div className="h-[26rem]" aria-hidden />}>
        <SignInForm googleEnabled={isGoogleEnabled()} />
      </Suspense>
    </AuthCard>
  );
}
