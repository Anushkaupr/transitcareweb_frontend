import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-gradient-to-b from-[#DCEEFB] to-[#CEE8F6] px-6 py-10 text-[#0F2A44]">
      {/* Decorative translucent background circles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-20 h-72 w-72 rounded-full bg-[#BBDDF6]/60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 -left-24 h-64 w-64 rounded-full bg-[#BCE3E8]/55"
      />

      <div className="relative z-10 flex w-full max-w-sm flex-col items-center">
        {children}
      </div>
    </main>
  );
}