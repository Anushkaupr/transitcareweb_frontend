import type { Metadata } from "next";
import Link from "next/link";
import { ForgetPasswordForm } from "@/components/auth/ForgetPasswordForm";
import { TransitLogo } from "@/components/auth/TransitLogo";

export const metadata: Metadata = { title: "Reset password" };

export default function ForgetPasswordPage() {
  return (
    <>
      <TransitLogo />

      <h1 className="mt-5 text-center text-[26px] font-bold text-[#0F2A44]">
        Forgot Password?
      </h1>
      <p className="mt-2 mb-8 text-center text-[13px] text-[#4E6478]">
        Enter your account email. We&apos;ll send a link to choose a new
        password.
      </p>

      <ForgetPasswordForm />

      <p className="mt-7 text-center text-[13px] text-[#0F2A44]">
        Remembered it?{" "}
        <Link
          href="/login"
          className="ml-1 font-medium text-[#5A7184] hover:underline"
        >
          Back to sign in
        </Link>
      </p>
    </>
  );
}