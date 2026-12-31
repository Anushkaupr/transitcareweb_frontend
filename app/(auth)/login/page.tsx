import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "@/components/auth/LoginForm";
import { TransitLogo } from "@/components/auth/TransitLogo";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <>
      <TransitLogo />

      <h1 className="mt-5 text-center text-[26px] leading-tight font-bold text-[#0F2A44]">
        Welcome back to
        <br />
        Transit Care
      </h1>
      <p className="mt-2 mb-8 text-center text-[13px] text-[#4E6478]">
        Empowering safer, smarter public journeys.
      </p>

      <LoginForm />

      <p className="mt-7 text-center text-[13px] text-[#0F2A44]">
        Don&apos;t have an account?{" "}
        <Link
          href="/register"
          className="ml-1 font-medium text-[#5A7184] hover:underline"
        >
          Sign Up
        </Link>
      </p>
    </>
  );
}