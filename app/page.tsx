import type { Metadata } from "next";
import { IndustrialProHome } from "@/components/sections/industrial-pro-home";
import "./industrial-pro.css";
import { COMPANY } from "@/constants/company";

export const metadata: Metadata = {
  title: { absolute: "Industrial Spare Parts Supplier in Qatar | KITEX Trading" },
  description: "KITEX Trading supplies industrial spare parts in Qatar, specialising in printing and packaging machinery and sourcing components for other industries.",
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
        "description": "Premium B2B industrial spare parts supplier in Doha, Qatar.",
        "knowsAbout": [
          "Printing and Packaging Machinery Spare Parts",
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
        "image": "https://www.kitextrading.com/images/industrial-pro/industrial-pro.webp",
        "telephone": COMPANY.phone,
        "email": COMPANY.email,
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

      <IndustrialProHome />
    </div>
  );
}
