import type { Metadata } from "next";
import { Suspense } from "react";
import { SignInForm } from "@/components/auth/SignInForm";

export const metadata: Metadata = { title: "Sign in" };

export default function SignInPage() {
  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 pt-12 sm:px-6 md:grid-cols-2 md:items-center">
      <div className="grain hidden aspect-[4/5] flex-col justify-end overflow-hidden rounded-[2rem] bg-ink p-10 text-paper md:flex">
        <p className="font-display text-7xl leading-[0.9] uppercase">
          Join the
          <br />
          <span className="text-volt">movement.</span>
        </p>
        <p className="mt-4 max-w-xs text-paper/60">Early access to drops and faster checkout.</p>
      </div>
      <div className="mx-auto w-full max-w-sm">
        <h1 className="font-display text-5xl uppercase">Sign in</h1>
        <p className="mt-2 text-smoke">New here? Signing in creates your account.</p>
        <Suspense>
          <SignInForm />
        </Suspense>
      </div>
    </div>
  );
}
