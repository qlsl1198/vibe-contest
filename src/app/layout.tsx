import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "sonner";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"),
  title: {
    default: "EduPulse — 교육 현장 AI 운영 동반자",
    template: "%s · EduPulse",
  },
  description:
    "교강사·수강생·운영자의 실제 페인 포인트를 AI로 해결하는 차세대 교육 솔루션. 코스·지식베이스·AI 튜터를 한 곳에서.",
  openGraph: {
    title: "EduPulse",
    description: "교육 현장 AI 운영 동반자 — 지식 베이스와 AI 튜터.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f7fb" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1220" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <a
          href="#main-content"
          className="fixed left-4 top-0 z-[100] -translate-y-full rounded-xl bg-[var(--card)] px-4 py-2 text-sm text-[var(--foreground)] shadow-[var(--shadow-soft)] transition focus:translate-y-4 focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
        >
          본문으로 건너뛰기
        </a>
        <SiteHeader />
        <main id="main-content" className="flex-1 outline-none" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
        <Toaster richColors position="top-center" />
      </body>
    </html>
  );
}
