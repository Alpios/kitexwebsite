"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Check, MapPin, Clock, ShieldCheck, ArrowRight, MessageCircle } from "lucide-react";
import { Container } from "../ui/container";
import { Section } from "../ui/section";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { COMPANY, getWhatsAppLink } from "@/constants/company";

const trustIndicators = [
  "Fast Quotation Response",
  "Genuine & Compatible Parts",
  "International Sourcing",
  "Technical Assistance",
];

export function FinalCTA() {
  return (
    <Section variant="dark" padding="lg" id="final-cta" className="relative overflow-hidden bg-primary text-white border-y-0">
      
      {/* Subtle Abstract Geometric Accents */}
      <div className="absolute inset-0 pointer-events-none opacity-10" aria-hidden="true">
        <div className="absolute top-0 right-0 w-96 h-96 border-4 border-white rounded-full translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-80 h-80 border-4 border-white rounded-full -translate-x-1/3 translate-y-1/3" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      </div>

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Heading & Trust */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight"
            >
              Looking for Industrial <br className="hidden sm:inline" />
              Spare Parts?
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-base sm:text-lg text-blue-100 leading-relaxed max-w-xl font-sans"
            >
              Whether you need genuine replacement parts, compatible alternatives, or assistance sourcing difficult-to-find industrial components, our team is ready to help. Contact us today for a fast and professional quotation.
            </motion.p>

            {/* Checkmark Trust Grid */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-blue-400/30"
            >
              {trustIndicators.map((indicator, idx) => (
                <div key={idx} className="flex items-center gap-2.5">
                  <div className="flex items-center justify-center size-5 rounded-full bg-blue-400/20 text-white shrink-0 border border-blue-400/40">
                    <Check className="size-3" />
                  </div>
                  <span className="text-sm font-bold tracking-wide text-white">
                    {indicator}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Card & Buttons */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Contact Summary Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Card className="bg-white text-foreground border border-blue-400/10 shadow-lg rounded-sm">
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-blue-50 border border-blue-100 rounded-sm text-primary shrink-0">
                      <MapPin className="size-4.5" />
                    </div>
                    <div className="space-y-0.5">
                      <div className="text-[10px] text-gray-600 font-bold uppercase tracking-wider">Business Location</div>
                      <div className="text-sm font-bold text-gray-900">Doha, Qatar</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-blue-50 border border-blue-100 rounded-sm text-primary shrink-0">
                      <Clock className="size-4.5" />
                    </div>
                    <div className="space-y-0.5">
                      <div className="text-[10px] text-gray-600 font-bold uppercase tracking-wider">Business Hours</div>
                      <div className="text-sm font-bold text-gray-900">Sunday – Thursday</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-blue-50 border border-blue-100 rounded-sm text-primary shrink-0">
                      <ShieldCheck className="size-4.5" />
                    </div>
                    <div className="space-y-0.5">
                      <div className="text-[10px] text-gray-600 font-bold uppercase tracking-wider">Direct Phone & WhatsApp</div>
                      <div className="text-xs text-gray-700 font-bold font-sans">{COMPANY.whatsappDisplay}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button
                href="/request-quote"
                size="lg"
                className="w-full bg-white text-primary hover:bg-gray-100 border border-transparent shadow-md font-bold"
              >
                Request a Quote
                <ArrowRight className="size-4 ml-1.5" />
              </Button>
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Chat with ${COMPANY.name} on WhatsApp`}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-whatsapp hover:bg-whatsapp-hover text-white font-bold rounded-sm shadow-md transition-colors text-sm"
              >
                <MessageCircle className="size-4 shrink-0" />
                <span>WhatsApp Quote</span>
              </a>
            </motion.div>

          </div>

        </div>
      </Container>
    </Section>
  );
}
