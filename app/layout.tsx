import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { FloatingUtilities } from "@/components/layout/floating-utilities";
import { MotionPreference } from "@/components/layout/motion-preference";
import "./globals.css";

const inter = localFont({
  src: "./fonts/Inter-wght.woff2",
  variable: "--font-inter",
  weight: "100 900",
  style: "normal",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "KITEX TRADING | Industrial Spare Parts Supplier | Doha, Qatar",
    template: "%s | KITEX TRADING",
  },
  description: "KITEX TRADING is a premium supplier of B2B industrial spare parts in Doha, Qatar, offering over 25 years of engineering expertise and technical sourcing solutions.",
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
    description: "Premium B2B supplier of industrial automation, mechanical, and electrical components. Backed by over 25 years of engineering expertise.",
    url: "https://www.kitextrading.com",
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
