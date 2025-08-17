import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nexpho.com"),
  title: {
    default: "Nexpho – End‑to‑End AI Solutions for Regulated Industries",
    template: "%s | Nexpho",
  },
  description:
    "From data to decisions — Nexpho builds custom digital platforms, workflow automation, AI insights, and secure integrations for compliance‑driven industries.",
  keywords: [
    "Nexpho",
    "AI",
    "automation",
    "pharma",
    "LIMS",
    "quality",
    "compliance",
    "cloud",
  ],
  openGraph: {
    title: "Nexpho – End‑to‑End AI Solutions",
    description:
      "Custom digital platforms, workflow automation, AI‑powered insights, and secure integrations for regulated industries.",
    url: "/",
    siteName: "Nexpho",
    images: [
      { url: "/nexpho_logo.png", width: 1200, height: 630, alt: "Nexpho" },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nexpho – End‑to‑End AI Solutions",
    description:
      "Custom platforms, automation, AI insights, and integrations for compliance‑driven industries.",
    images: ["/nexpho_logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-gray-900`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
