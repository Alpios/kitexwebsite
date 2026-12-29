import * as React from "react";
import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = {
  title: "Terms & Conditions | KITEX TRADING - Doha, Qatar",
  description: "Read the Terms & Conditions of KITEX TRADING regarding B2B inquiries and industrial spare parts supply in Doha, Qatar.",
  alternates: {
    canonical: "https://www.kitextrading.com/terms-and-conditions",
  },
};

export default function TermsAndConditionsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader
        title="Terms & Conditions"
        description="Last updated: July 2026"
        breadcrumbs={[{ label: "Terms & Conditions", href: "/terms-and-conditions" }]}
      />
      <Section variant="default" padding="md">
        <Container className="max-w-3xl">
          <div className="prose prose-blue text-sm text-gray-600 space-y-6 leading-relaxed">
            <p>
              Please read these terms and conditions carefully before using our website or submitting Requests for Quotations (RFQs).
            </p>
            <h3 className="font-bold text-lg text-foreground mt-6">1. Quote Validity</h3>
            <p>
              Any formal quotation issued by KITEX TRADING is valid for the duration specified on the official PDF document (typically 30 days), subject to manufacturer pricing adjustments and transport/logistics cost fluctuations.
            </p>
            <h3 className="font-bold text-lg text-foreground mt-6">2. Spare Parts Conformity</h3>
            <p>
              Our technical team makes every effort to verify cross-reference codes based on specifications provided. However, the final responsibility to ensure compatibility with client machinery lies with the client&apos;s engineering department prior to order confirmation.
            </p>
            <h3 className="font-bold text-lg text-foreground mt-6">3. Governing Law</h3>
            <p>
              These terms are governed by the applicable laws of the State of Qatar. Disputes arising under these terms shall be subject to the exclusive jurisdiction of the competent courts of Qatar.
            </p>
          </div>
        </Container>
      </Section>
    </div>
  );
}
