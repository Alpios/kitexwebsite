import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { FloatingUtilities } from "@/components/layout/floating-utilities";
import { MotionPreference } from "@/components/layout/motion-preference";
import { SITE_URL } from "@/constants/company";
import "./globals.css";

const inter = localFont({
  src: "./fonts/Inter-wght.woff2",
  variable: "--font-inter",
  weight: "100 900",
  style: "normal",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "KITEX TRADING | Industrial Spare Parts Supplier | Doha, Qatar",
  description: "KITEX Trading supplies printing and packaging machinery spare parts and industrial components in Qatar. Browse categories, explore manufacturers and request a quotation.",
  keywords: [
    "industrial spare parts",
    "automation components",
    "pneumatics Qatar",
    "bearings Doha",
    "electrical spares",
    "KITEX TRADING",
    "Qatar spare parts supplier"
  ],
  authors: [{ name: "KITEX TRADING" }],
  creator: "KITEX TRADING",
  publisher: "KITEX TRADING",
  formatDetection: {
    email: false,
    address: true,
    telephone: true,
  },
  openGraph: {
    title: "KITEX TRADING | Industrial Spare Parts Supplier | Doha, Qatar",
    description: "Industrial spare parts supplier in Doha, Qatar, with specialist experience in printing and packaging machinery.",
    url: SITE_URL,
    images: [{ url: "/images/industrial-pro/industrial-pro.webp", alt: "Industrial printing machinery" }],
    siteName: "KITEX TRADING",
    locale: "en_QA",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        <Header />
        <MotionPreference>
          <main id="main-content" tabIndex={-1} className="flex-1 flex flex-col">{children}</main>
        </MotionPreference>
        <Footer />
        <FloatingUtilities />
      </body>
    </html>
  );
}
