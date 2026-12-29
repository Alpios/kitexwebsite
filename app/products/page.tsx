import * as React from "react";
import type { Metadata } from "next";
import { ProductsContent } from "@/components/sections/products-content";

export const metadata: Metadata = {
  title: "Industrial Spare Parts Catalog | KITEX TRADING Doha, Qatar",
  description: "Browse the industrial spare parts catalog from KITEX TRADING in Doha, Qatar. We source genuine and compatible bearings, seals, couplings, pneumatics, and more.",
  alternates: {
    canonical: "https://www.kitextrading.com/products",
  },
  openGraph: {
    title: "Industrial Spare Parts Catalog | KITEX TRADING Doha, Qatar",
    description: "Browse the industrial spare parts catalog from KITEX TRADING in Doha, Qatar. We source genuine and compatible bearings, seals, couplings, pneumatics, and more.",
    url: "https://www.kitextrading.com/products",
    siteName: "KITEX TRADING",
    locale: "en_QA",
    type: "website",
  },
};

export default function ProductsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.kitextrading.com/products/#breadcrumb",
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
            "name": "Products",
            "item": "https://www.kitextrading.com/products"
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

      <ProductsContent />
    </div>
  );
}
