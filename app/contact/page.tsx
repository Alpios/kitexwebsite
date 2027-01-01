import * as React from "react";
import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone, MapPin, Clock, MessageCircle } from "lucide-react";
import { COMPANY, getWhatsAppLink, SITE_URL } from "@/constants/company";

export const metadata: Metadata = {
  title: "Contact Us | KITEX TRADING - Doha, Qatar",
  description: "Get in touch with KITEX TRADING in Doha, Qatar. Reach out for spare parts inquiries, technical cross-referencing, or quotation assistance.",
  alternates: { canonical: new URL("/contact", SITE_URL).href },
};

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader
        title={`Contact ${COMPANY.name}`}
        description="Our sales and technical support teams are ready to assist with your spare parts requirements."
        breadcrumbs={[{ label: "Contact", href: "/contact" }]}
      />

      <Section variant="default" padding="md">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Details Grid Column */}
            <div className="flex flex-col gap-8">
              <div>
                <span className="text-xs font-bold text-primary tracking-wider uppercase">Get In Touch</span>
                <h2 className="text-3xl font-bold tracking-tight text-foreground mt-2 mb-4">
                  Office Coordinates
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  For RFQs, order status, or technical compatibility inquiries, contact our Doha team directly.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <Card>
                  <CardContent className="pt-6 flex flex-col gap-3">
                    <MapPin className="size-6 text-primary" />
                    <h3 className="font-bold text-sm text-foreground">Location</h3>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      Doha, Qatar
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6 flex flex-col gap-3">
                    <Phone className="size-6 text-primary" />
                    <h3 className="font-bold text-sm text-foreground">Phone</h3>
                    <a href={`tel:${COMPANY.phoneRaw}`} className="max-sm:flex max-sm:min-h-11 max-sm:items-center text-xs text-gray-500 hover:text-primary transition-colors">
                      {COMPANY.phone}
                    </a>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6 flex flex-col gap-3">
                    <Mail className="size-6 text-primary" />
                    <h3 className="font-bold text-sm text-foreground">Email</h3>
                    <a href={`mailto:${COMPANY.email}`} className="max-sm:flex max-sm:min-h-11 max-sm:items-center text-xs text-gray-500 hover:text-primary transition-colors">
                      {COMPANY.email}
                    </a>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6 flex flex-col gap-3">
                    <MessageCircle className="size-6 text-whatsapp" />
                    <h3 className="font-bold text-sm text-foreground">WhatsApp Instant Chat</h3>
                    <a
                      href={getWhatsAppLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`WhatsApp ${COMPANY.whatsappDisplay}`}
                      className="max-sm:flex max-sm:min-h-11 max-sm:items-center text-xs font-bold text-whatsapp hover:underline"
                    >
                      {COMPANY.whatsappDisplay}
                    </a>
                  </CardContent>
                </Card>

                <Card className="sm:col-span-2">
                  <CardContent className="pt-6 flex flex-col gap-3">
                    <Clock className="size-6 text-primary" />
                    <h3 className="font-bold text-sm text-foreground">Business Hours</h3>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      Sat – Thu: 8:00 AM – 5:30 PM<br />
                      Friday: Closed
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Office Information Card Column */}
            <div className="flex flex-col justify-center">
              <Card className="border border-border-light bg-secondary-bg rounded-md shadow-sm h-full flex flex-col justify-between p-8 font-sans">
                <div className="space-y-6">
                  <div className="border-b border-border-light pb-4">
                    <span className="text-xs font-bold text-primary tracking-wider uppercase">Direct Contact Summary</span>
                    <h3 className="text-2xl font-black tracking-tight text-foreground mt-1">
                      Office Information
                    </h3>
                  </div>

                  <div className="space-y-5 text-sm">
                    <div className="flex items-start gap-3">
                      <MapPin className="size-5 text-primary shrink-0 mt-0.5" />
                      <div>
                        <strong className="block text-foreground text-xs font-bold uppercase tracking-wider mb-0.5">Office Address</strong>
                        <span className="text-gray-600">Doha, Qatar</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Phone className="size-5 text-primary shrink-0 mt-0.5" />
                      <div>
                        <strong className="block text-foreground text-xs font-bold uppercase tracking-wider mb-0.5">Phone Number</strong>
                        <a href={`tel:${COMPANY.phoneRaw}`} className="max-sm:flex max-sm:min-h-11 max-sm:items-center text-gray-600 hover:text-primary transition-colors">
                          {COMPANY.phone}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Mail className="size-5 text-primary shrink-0 mt-0.5" />
                      <div>
                        <strong className="block text-foreground text-xs font-bold uppercase tracking-wider mb-0.5">Business Email</strong>
                        <a href={`mailto:${COMPANY.email}`} className="max-sm:flex max-sm:min-h-11 max-sm:items-center text-gray-600 hover:text-primary transition-colors">
                          {COMPANY.email}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <MessageCircle className="size-5 text-whatsapp shrink-0 mt-0.5" />
                      <div>
                        <strong className="block text-foreground text-xs font-bold uppercase tracking-wider mb-0.5">WhatsApp</strong>
                        <a
                          href={getWhatsAppLink()}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`WhatsApp ${COMPANY.whatsappDisplay}`}
                          className="max-sm:flex max-sm:min-h-11 max-sm:items-center text-gray-600 hover:text-whatsapp transition-colors"
                        >
                          {COMPANY.whatsappDisplay}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock className="size-5 text-primary shrink-0 mt-0.5" />
                      <div>
                        <strong className="block text-foreground text-xs font-bold uppercase tracking-wider mb-0.5">Business Hours</strong>
                        <span className="text-gray-600">Saturday – Thursday: 8:00 AM – 5:30 PM (Friday: Closed)</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-border-light mt-8">
                  <p className="text-xs text-gray-500 leading-relaxed font-sans">
                    KITEX TRADING is committed to providing prompt technical verification and logistics services for all industrial operators in Doha and across Qatar.
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
}
