import * as React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { brandsData } from "@/data/brands";

export const metadata: Metadata = {
  title: "Supported Brands | KITEX TRADING - Doha, Qatar",
  description: "Browse the manufacturer brands we support for industrial spare parts sourcing in Qatar, including SKF, Festo, Siemens, Parker, SMC, and more.",
  alternates: {
    canonical: "https://www.kitextrading.com/brands",
  },
  openGraph: {
    title: "Supported Brands | KITEX TRADING - Doha, Qatar",
    description: "Browse the manufacturer brands we support for industrial spare parts sourcing in Qatar, including SKF, Festo, Siemens, Parker, SMC, and more.",
    url: "https://www.kitextrading.com/brands",
    siteName: "KITEX TRADING",
    locale: "en_QA",
    type: "website",
  },
};

export default function BrandsPage() {
  return (
    <div className="flex flex-col min-h-screen font-sans">
      <PageHeader
        title="Supported Manufacturer Brands"
        description="We source original and compatible parts from leading engineering and automation manufacturers."
        breadcrumbs={[{ label: "Brands", href: "/brands" }]}
      />

      <Section variant="default" padding="md">
        <Container>
          <SectionHeading
            title="Manufacturer Sourcing Portfolio"
            subtitle="Genuine and compatible spare parts engineered for operational compliance and minimal downtime."
            align="center"
          />

          {/* Brands Responsive Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-4">
            {brandsData.map((brand) => (
              <Card
                key={brand.id}
                className="flex flex-col border border-border-light shadow-sm bg-white rounded-sm h-full hover:-translate-y-1 hover:shadow-md hover:border-primary/40 transition-all duration-300 ease-in-out overflow-hidden"
              >
                
                {/* Brand Logo / Image Container */}
                <div className="relative w-full h-36 border-b border-border-light/75 bg-gray-50 flex items-center justify-center">
                  {brand.image ? (
                    <div className="relative w-full h-full p-6 flex items-center justify-center bg-white">
                      <Image
                        src={brand.image}
                        alt={`${brand.name} industrial products`}
                        fill
                        loading="lazy"
                        className="object-contain p-4 filter brightness-95"
                        sizes="(max-w-768px) 100vw, (max-w-1200px) 50vw, 380px"
                      />
                    </div>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gray-100/50">
                      <span className="text-2xl font-black text-gray-400 tracking-widest select-none">
                        {brand.logoText}
                      </span>
                    </div>
                  )}
                </div>

                {/* Content Block */}
                <CardHeader className="pt-5 pb-3 px-6 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <CardTitle className="text-lg font-bold text-foreground">
                      {brand.name}
                    </CardTitle>
                    <CardDescription className="text-xs text-gray-500 leading-relaxed font-sans min-h-[40px]">
                      {brand.description}
                    </CardDescription>
                  </div>
                </CardHeader>

                {/* Tags Block */}
                <CardContent className="pt-0 pb-5 px-6 border-t border-gray-50 mt-auto">
                  <div className="flex flex-wrap gap-1.5 pt-4">
                    {brand.categories.map((cat, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-bold bg-secondary-bg text-gray-600 px-2 py-0.5 rounded-sm border border-border-light/60"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                </CardContent>

              </Card>
            ))}
          </div>

          {/* Compliance Trademark Disclaimer */}
          <div className="mt-16 text-center max-w-4xl mx-auto border-t border-border-light pt-8">
            <p className="text-xs text-gray-400 leading-relaxed font-sans">
              All trademarks, brand names, and logos are the property of their respective owners. KITEX TRADING is an independent supplier and is not an authorized distributor or representative of the brands displayed unless explicitly stated.
            </p>
          </div>

        </Container>
      </Section>
    </div>
  );
}
