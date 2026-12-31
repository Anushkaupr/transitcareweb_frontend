import type { Metadata } from "next";
import Link from "next/link";
import { TransitLogo } from "@/components/auth/TransitLogo";

export const metadata: Metadata = { title: "Transit Care" };

export default function HomePage() {
  return (
    <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-gradient-to-b from-[#DCEEFB] to-[#CEE8F6] px-6 py-12 text-[#0F2A44]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-20 h-72 w-72 rounded-full bg-[#BBDDF6]/60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 -left-24 h-64 w-64 rounded-full bg-[#BCE3E8]/55"
      />

      <div className="relative z-10 flex w-full max-w-sm flex-col items-center text-center">
        <TransitLogo framed />

        <h1 className="mt-10 text-[28px] leading-tight font-bold tracking-tight text-[#0F2A44]">
          Your Voice for
          <br />
          Better Public Transport
        </h1>
        <p className="mt-3 text-[15px] text-[#4E6478]">
          Report. Track. Improve.
        </p>

        <div className="mt-20 flex w-full flex-col gap-5 text-left">
          <div>
            <p className="mb-2 pl-2 text-sm font-semibold text-[#0F2A44]">
              Don&apos;t have an account?
            </p>
            <Link
              href="/register"
              className="flex h-12 w-full items-center justify-center rounded-full bg-[#2AB34A] text-[15px] font-semibold text-white shadow-sm transition hover:bg-[#249c40]"
            >
              Register
            </Link>
          </div>

          <div>
            <p className="mb-2 pl-2 text-sm font-semibold text-[#0F2A44]">
              Already have an account?
            </p>
            <Link
              href="/login"
              className="flex h-12 w-full items-center justify-center rounded-full bg-[#5A75B8] text-[15px] font-semibold text-white shadow-sm transition hover:bg-[#4c64a1]"
            >
              Login
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}