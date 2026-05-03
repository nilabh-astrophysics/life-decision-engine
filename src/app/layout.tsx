import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import { Activity, History } from "lucide-react";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"]
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"]
});

export const metadata: Metadata = {
  title: "Life Decision Engine",
  description: "AI-powered life decision analysis with risk, confidence, and future simulation."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="antialiased">
        <div className="min-h-screen">
          <header className="sticky top-0 z-30 border-b border-white/10 bg-[#050609]/[0.82] backdrop-blur-xl">
            <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6">
              <Link href="/" className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-lg border border-teal-300/30 bg-teal-300/10 text-teal-200">
                  <Activity className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold uppercase text-white sm:text-base">
                  Life Decision Engine
                </span>
              </Link>

              <nav className="flex items-center gap-2">
                <Link
                  href="/history"
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-white/10 px-3 text-sm text-white/80 transition hover:border-teal-300/40 hover:text-white"
                >
                  <History className="h-4 w-4" aria-hidden="true" />
                  <span>History</span>
                </Link>
              </nav>
            </div>
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}
