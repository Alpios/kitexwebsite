import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { FloatingUtilities } from "@/components/layout/floating-utilities";
import { SITE_URL } from "@/constants/company";
import "./globals.css";

const inter = localFont({
  src: "./fonts/Inter-latin-wght.woff2",
  variable: "--font-inter",
  weight: "100 900",
  style: "normal",
  display: "swap",
  adjustFontFallback: false,
});

// Keep the original font for characters outside the core Latin subset.
const interFull = localFont({
  src: "./fonts/Inter-wght.woff2",
  variable: "--font-inter-full",
  weight: "100 900",
  display: "swap",
  preload: false,
  declarations: [
    { prop: "unicode-range", value: "U+0250-02FF,U+0370-1FFF,U+2070-209F,U+20D0-2121,U+2123-218F,U+219A-2211,U+2213-2214,U+2216-FEFE,U+FF00-FFFC,U+FFFE-10FFFF" },
  ],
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
    <html lang="en" className={`${inter.variable} ${interFull.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        <Header />
        <main id="main-content" tabIndex={-1} className="flex-1 flex flex-col">{children}</main>
        <Footer />
        <FloatingUtilities />
      </body>
    </html>
  );
}
