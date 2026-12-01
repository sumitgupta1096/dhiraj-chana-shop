import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { pool } from "@/lib/neon";
import LayoutWrapper from "@/components/LayoutWrapper";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://dhirajchanashop.com'),
  title: "Dhiraj Chana Shop - Premium Roasted Snacks & Legumes Since 1960",
  description: "Discover the finest quality roasted snacks, legumes, dry fruits, and specialty items at Dhiraj Chana Shop. Serving Mumbai since 1960 with fresh daily roasts, premium ingredients, and bulk orders for events.",
  keywords: ["roasted snacks", "legumes", "dry fruits", "peanuts", "chickpeas", "makhana", "chikki", "Mumbai snacks", "Goregaon", "bulk orders"],
  authors: [{ name: "Dhiraj Chana Shop" }],
  creator: "Dhiraj Chana Shop",
  publisher: "Dhiraj Chana Shop",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://dhirajchanashop.com",
    title: "Dhiraj Chana Shop - Premium Roasted Snacks Since 1960",
    description: "Fresh daily roasted snacks, premium legumes, dry fruits & specialty items since 1960.",
    siteName: "Dhiraj Chana Shop",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Dhiraj Chana Shop - Premium Roasted Snacks",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dhiraj Chana Shop - Premium Roasted Snacks",
    description: "Fresh daily roasted snacks, premium legumes, dry fruits & specialty items since 1960.",
    images: ["/images/og-image.jpg"],
  },
  icons: {
    icon: "https://raw.githubusercontent.com/sumitgupta1096/cdn/main/logonew.png",
    shortcut: "https://raw.githubusercontent.com/sumitgupta1096/cdn/main/logonew.png",
    apple: "https://raw.githubusercontent.com/sumitgupta1096/cdn/main/logonew.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#F25C19",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Fetch brand settings from Neon
  let logoUrl = "/images/logo.png";
  try {
    const { rows } = await pool.query("SELECT setting_key, setting_value FROM brand_settings");
    const settings = Object.fromEntries(rows.map((r: { setting_key: string; setting_value: string }) => [r.setting_key, r.setting_value]));
    logoUrl = settings.logo_url || logoUrl;
  } catch {
    // Use defaults if table doesn't exist yet
  }

  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-screen flex flex-col bg-neutral-50 text-neutral-900">
        <LayoutWrapper logoUrl={logoUrl}>
          {children}
        </LayoutWrapper>
      </body>
    </html>
  );
}
