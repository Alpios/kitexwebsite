import * as React from "react";
import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = {
  title: "Privacy Policy | KITEX TRADING - Doha, Qatar",
  description: "Read the Privacy Policy of KITEX TRADING regarding B2B inquiries and data usage in Doha, Qatar.",
  alternates: {
    canonical: "https://www.kitextrading.com/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader
        title="Privacy Policy"
        description="Last updated: July 2026"
        breadcrumbs={[{ label: "Privacy Policy", href: "/privacy-policy" }]}
      />
      <Section variant="default" padding="md">
        <Container className="max-w-3xl">
          <div className="prose prose-blue text-sm text-gray-600 space-y-6 leading-relaxed">
            <p>
              At KITEX TRADING, we respect your privacy and are committed to protecting the information you share with us during your corporate inquiries, purchase orders, or technical requests.
            </p>
            <h3 className="font-bold text-lg text-foreground mt-6">1. Information Collection</h3>
            <p>
              We collect corporate details (such as names, business email addresses, company names, and phone numbers) provided by you in the Request Quote or Contact forms. This information is solely used to verify specifications, construct formal quotations, and fulfill orders.
            </p>
            <h3 className="font-bold text-lg text-foreground mt-6">2. Information Sharing</h3>
            <p>
              We do not sell or rent your corporate data to third parties. We may share specifications with manufacturer support engineers and logistics partners solely for verifying component compatibility and delivery options.
            </p>
            <h3 className="font-bold text-lg text-foreground mt-6">3. Security</h3>
            <p>
              We utilize standard administrative and technical protocols to protect your business information from unauthorized access, loss, or alteration.
            </p>
          </div>
        </Container>
      </Section>
    </div>
  );
}
