import type { Metadata } from "next";
import Link from "next/link";
import { RegisterForm } from "@/components/auth/RegisterForm";
import { TransitLogo } from "@/components/auth/TransitLogo";

export const metadata: Metadata = { title: "Create Account" };

export default function RegisterPage() {
  return (
    <>
      <TransitLogo />

      <h1 className="mt-4 text-center text-[26px] font-bold text-[#0F2A44]">
        Create Account
      </h1>
      <p className="mt-1.5 mb-6 text-center text-[13px] text-[#4E6478]">
        Join Transit Care for safer public journeys.
      </p>

      <RegisterForm />

      <p className="mt-6 text-center text-[13px] text-[#0F2A44]">
        Already have an account?{" "}
        <Link
          href="/login"
          className="ml-1 font-medium text-[#5A7184] hover:underline"
        >
          Login
        </Link>
      </p>
    </>
  );
}