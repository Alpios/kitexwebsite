"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Package,
  Globe,
  Wrench,
  Clock,
  Truck,
  ClipboardList,
  ArrowRight,
  LucideIcon
} from "lucide-react";
import { Container } from "../ui/container";
import { Section } from "../ui/section";
import { SectionHeading } from "../ui/section-heading";
import { Card, CardHeader, CardTitle, CardContent } from "../ui/card";
import { IconWrapper } from "../ui/icon-wrapper";
import { servicesData } from "@/data/services";

const iconMap: Record<string, LucideIcon> = {
  "parts-supply": Package,
  "global-sourcing": Globe,
  "technical-assistance": Wrench,
  "emergency-support": Clock,
  "fast-delivery": Truck,
  "custom-procurement": ClipboardList,
};

export function ServicesOverview() {
  return (
    <Section variant="secondary" padding="md" id="services-overview">
      <Container>
        <SectionHeading
          title="Our Services"
          subtitle="Providing reliable industrial spare parts, professional sourcing, and responsive technical support to help businesses reduce downtime and keep operations running efficiently."
          tag="Capabilities"
          align="center"
        />

        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {servicesData.map((item, idx) => {
            const IconComponent = iconMap[item.id] || Wrench;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: 0.05 * idx }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="flex group"
              >
                <Card className="flex flex-col flex-1 border border-border-light bg-white shadow-sm hover:shadow-md transition-shadow duration-200">
                  <CardHeader className="flex flex-row items-center gap-4 pb-4">
                    <IconWrapper variant="primary" size="md" className="group-hover:scale-105 transition-transform duration-200">
                      <IconComponent className="size-5" />
                    </IconWrapper>
                    <CardTitle className="text-base font-bold text-foreground">
                      {item.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col justify-between pt-0 pb-5">
                    <p className="text-sm text-gray-500 leading-relaxed font-sans flex-1 mb-4">
                      {item.shortDescription}
                    </p>
                    
                    {/* Learn More link */}
                    <Link
                      href="/services"
                      className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:text-primary-hover focus-visible:outline-2 py-1 w-fit"
                      aria-label={`Learn more about KITEX TRADING ${item.title}`}
                    >
                      <span>Learn More</span>
                      <ArrowRight className="size-3.5 group-hover:translate-x-1 transition-transform duration-200" />
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
