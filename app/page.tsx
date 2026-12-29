import * as React from "react";
import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { AboutPreview } from "@/components/sections/about-preview";
import { WhyChoose } from "@/components/sections/why-choose";
import { TrustStats } from "@/components/sections/trust-stats";
import { ProductCategories } from "@/components/sections/product-categories";
import { ServicesOverview } from "@/components/sections/services-overview";
import { BrandsShowcase } from "@/components/sections/brands-showcase";
import { FinalCTA } from "@/components/sections/final-cta";
import { COMPANY } from "@/constants/company";

export const metadata: Metadata = {
  title: "Industrial Spare Parts Supplier in Qatar | KITEX TRADING",
  description: "KITEX TRADING supplies genuine and compatible industrial spare parts, mechanical components, electrical products, bearings, seals, couplings, sensors, drives, and more across Qatar.",
  alternates: {
    canonical: "https://www.kitextrading.com",
  },
};

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://www.kitextrading.com/#organization",
        "name": COMPANY.name,
        "url": "https://www.kitextrading.com",
        "logo": "https://www.kitextrading.com/images/industrial_hero.png",
        "description": "Premium B2B industrial spare parts supplier in Doha, Qatar.",
        "knowsAbout": [
          "Industrial Spare Parts Sourcing",
          "Mechanical Seals & O-Rings",
          "Precision Ball Bearings",
          "Pneumatic Cylinders & Valves",
          "Electrical Panels & Switchgears",
          "Drives & Industrial Motors"
        ]
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://www.kitextrading.com/#localbusiness",
        "name": COMPANY.name,
        "image": "https://www.kitextrading.com/images/industry_placeholder.png",
        "telephone": COMPANY.phone,
        "email": COMPANY.email,
        "priceRange": "$$",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Doha",
          "addressCountry": "QA"
        },
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "Saturday",
            "Sunday",
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday"
          ],
          "opens": "08:00",
          "closes": "17:30"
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

      {/* Homepage Sections */}
      <Hero />
      <AboutPreview />
      <WhyChoose />
      <TrustStats />
      <ProductCategories />
      <ServicesOverview />
      <BrandsShowcase />
      <FinalCTA />
    </div>
  );
}
