import * as React from "react";
import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { servicesData } from "@/data/services";
import { CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "B2B Services | KITEX TRADING - Doha, Qatar",
  description: "Explore our B2B industrial services in Doha, including international spare parts sourcing, logistics, and technical cross-referencing support.",
  alternates: {
    canonical: "https://www.kitextrading.com/services",
  },
  openGraph: {
    title: "B2B Services | KITEX TRADING - Doha, Qatar",
    description: "Explore our B2B industrial services in Doha, including international spare parts sourcing, logistics, and technical cross-referencing support.",
    url: "https://www.kitextrading.com/services",
    siteName: "KITEX TRADING",
    locale: "en_QA",
    type: "website",
  },
};

export default function ServicesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader
        title="Our Industrial Services"
        description="Providing technical procurement support, logistics management, and sourcing assistance to minimize downtime."
        breadcrumbs={[{ label: "Services", href: "/services" }]}
      />

      <Section variant="default" padding="md">
        <Container>
          <SectionHeading
            title="Sourcing & Logistics Capabilities"
            subtitle="How we support procurement teams and maintenance engineers in Doha, Qatar."
            align="center"
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {servicesData.map((service) => (
              <Card key={service.id} className="flex flex-col">
                <CardHeader>
                  <CardTitle className="text-lg text-primary">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col flex-1 gap-6">
                  <p className="text-sm text-gray-600 leading-relaxed flex-1">
                    {service.fullDescription}
                  </p>
                  <div className="border-t border-border-light/50 pt-4">
                    <div className="text-xs font-bold text-gray-600 uppercase tracking-wider mb-3">Key Features:</div>
                    <ul className="space-y-2 text-sm text-gray-700">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="size-4 text-primary shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </Section>
    </div>
  );
}
