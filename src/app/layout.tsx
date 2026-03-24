import type { Metadata } from "next";
import { displayFont, bodyFont, monoFont } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Antony Omeri — Fintech Infrastructure Engineer",
  description:
    "Engineering leader and fintech architect. 15+ years building wallets, payment switches, and transaction platforms across East Africa.",
  openGraph: {
    title: "Antony Omeri — Fintech Infrastructure Engineer",
    description:
      "Engineering leader and fintech architect. 15+ years building wallets, payment switches, and transaction platforms across East Africa.",
    type: "website",
    locale: "en_US",
    siteName: "Antony Omeri",
  },
  twitter: {
    card: "summary_large_image",
    title: "Antony Omeri — Fintech Infrastructure Engineer",
    description:
      "Engineering leader and fintech architect. Nairobi.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable}`}
    >
      <body className="min-h-screen antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[200] focus:rounded-md focus:px-4 focus:py-2 focus:text-sm"
          style={{
            backgroundColor: "var(--color-accent)",
            color: "var(--color-bg)",
          }}
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
