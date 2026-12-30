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
            <h2 className="font-bold text-lg text-foreground mt-6">1. Information Collection</h2>
            <p>
              We collect corporate details (such as names, business email addresses, company names, and phone numbers) that you provide through the quotation form or when contacting us directly. We use those details to respond to enquiries, check specifications, prepare quotations and fulfil orders.
            </p>
            <h2 className="font-bold text-lg text-foreground mt-6">2. Quotation Channels</h2>
            <p>
              Email enquiries are delivered to KITEX TRADING through Zoho Mail. If you choose WhatsApp, the details you entered are passed to WhatsApp to prepare a draft. Review the draft in WhatsApp and choose whether to send it.
            </p>
            <h2 className="font-bold text-lg text-foreground mt-6">3. Information Sharing</h2>
            <p>
              We do not sell or rent your corporate data to third parties. We may share specifications with manufacturer support engineers and logistics partners solely for verifying component compatibility and delivery options.
            </p>
            <h2 className="font-bold text-lg text-foreground mt-6">4. Security</h2>
            <p>
              We utilize standard administrative and technical protocols to protect your business information from unauthorized access, loss, or alteration.
            </p>
          </div>
        </Container>
      </Section>
    </div>
  );
}
