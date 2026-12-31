import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Transit Care",
    template: "%s | Transit Care",
  },
  description: "Your voice for better public transport.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#EEF6FC] text-[#0F2A44] antialiased">
        {children}
      </body>
    </html>
  );
}