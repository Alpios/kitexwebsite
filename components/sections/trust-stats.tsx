"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Award, Globe, Clock, Factory, CheckCircle } from "lucide-react";
import { Container } from "../ui/container";
import { Section } from "../ui/section";
import { SectionHeading } from "../ui/section-heading";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../ui/card";
import { IconWrapper } from "../ui/icon-wrapper";
import { Divider } from "../ui/divider";

const stats = [
  {
    icon: Award,
    value: "25+",
    subtitle: "Years of Experience in the UAE",
    description: "Supplying industrial spare parts with decades of technical knowledge.",
  },
  {
    icon: Globe,
    value: "Global",
    subtitle: "Procurement Network",
    description: "Sourcing genuine and compatible spare parts from trusted international suppliers.",
  },
  {
    icon: Clock,
    value: "Fast",
    subtitle: "Quotation Response",
    description: "Prompt responses to enquiries to reduce procurement delays.",
  },
  {
    icon: Factory,
    value: "Multiple",
    subtitle: "Industries Served",
    description: "Supporting manufacturing, printing, packaging, food processing, HVAC, oil & gas, water treatment, and more.",
  },
];

const highlights = [
  "Genuine & Compatible Parts",
  "International Sourcing",
  "Technical Assistance",
  "Reliable Supply",
];

export function TrustStats() {
  return (
    <Section variant="default" padding="md" id="trust-stats">
      <Container>
        <SectionHeading
          title="Trusted by Industrial Businesses Across Qatar"
          subtitle="Helping factories, maintenance teams, engineering companies, and industrial businesses source reliable spare parts with professional service and responsive support."
          tag="Proven Credibility"
          align="center"
        />

        {/* 4-Column Statistics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-16">
          {stats.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: 0.05 * idx }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="flex"
              >
                <Card className="flex flex-col flex-1 border border-border-light shadow-sm hover:shadow-md transition-shadow duration-200">
                  <CardHeader className="flex flex-col gap-3 pb-3">
                    <IconWrapper variant="primary" size="md">
                      <IconComponent className="size-5" />
                    </IconWrapper>
                    <div className="space-y-1">
                      <span className="text-3xl font-black text-primary tracking-tight block">
                        {item.value}
                      </span>
                      <CardTitle className="text-sm font-bold text-foreground">
                        {item.subtitle}
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <CardDescription className="text-xs text-gray-500 leading-relaxed font-sans">
                      {item.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Horizontal Highlight Row */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-4xl mx-auto pt-8 border-t border-border-light/80"
        >
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-2">
            {highlights.map((item, idx) => (
              <React.Fragment key={idx}>
                <div className="flex items-center gap-2 px-6">
                  <CheckCircle className="size-4.5 text-primary shrink-0" />
                  <span className="text-sm font-bold text-gray-700 tracking-wide">
                    {item}
                  </span>
                </div>
                {idx < highlights.length - 1 && (
                  <Divider
                    orientation="vertical"
                    className="hidden md:block h-6 bg-border-light/80"
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </motion.div>

      </Container>
    </Section>
  );
}
