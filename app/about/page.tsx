import * as React from "react";
import type { Metadata } from "next";
import { AboutContent } from "@/components/sections/about-content";

export const metadata: Metadata = {
  title: "About KITEX TRADING | Industrial Spare Parts Supplier in Qatar",
  description: "Learn more about KITEX TRADING, a trusted supplier of industrial spare parts, international sourcing solutions, and technical support for industries across Qatar.",
  alternates: {
    canonical: "https://www.kitextrading.com/about",
  },
  openGraph: {
    title: "About KITEX TRADING | Industrial Spare Parts Supplier in Qatar",
    description: "Learn more about KITEX TRADING, a trusted supplier of industrial spare parts, international sourcing solutions, and technical support for industries across Qatar.",
    url: "https://www.kitextrading.com/about",
    siteName: "KITEX TRADING",
    locale: "en_QA",
    type: "website",
  },
};

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.kitextrading.com/about/#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://www.kitextrading.com"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "About Us",
            "item": "https://www.kitextrading.com/about"
          }
        ]
      },
      {
        "@type": "Organization",
        "@id": "https://www.kitextrading.com/#organization",
        "name": "KITEX TRADING",
        "url": "https://www.kitextrading.com",
        "logo": "https://www.kitextrading.com/images/industrial_hero.png",
        "description": "Premium B2B industrial spare parts supplier in Doha, Qatar.",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Doha",
          "addressCountry": "QA"
        }
      }
    ]
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <AboutContent />
    </div>
  );
}
