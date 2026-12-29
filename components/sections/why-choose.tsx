"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Globe, Clock, Wrench, Truck, Factory } from "lucide-react";
import { Container } from "../ui/container";
import { Section } from "../ui/section";
import { SectionHeading } from "../ui/section-heading";
import { Card, CardHeader, CardTitle, CardContent } from "../ui/card";
import { IconWrapper } from "../ui/icon-wrapper";

const features = [
  {
    icon: ShieldCheck,
    title: "Genuine & Compatible Parts",
    description: "Supply quality components from trusted manufacturers and verified alternatives.",
  },
  {
    icon: Globe,
    title: "International Procurement",
    description: "Source difficult-to-find industrial spare parts through a global supplier network.",
  },
  {
    icon: Clock,
    title: "Fast Response",
    description: "Respond promptly to enquiries and quotation requests.",
  },
  {
    icon: Wrench,
    title: "Technical Support",
    description: "Assist customers in identifying suitable replacement parts.",
  },
  {
    icon: Truck,
    title: "Reliable Delivery",
    description: "Support timely procurement for planned maintenance and urgent requirements.",
  },
  {
    icon: Factory,
    title: "Wide Industry Coverage",
    description: "Serve manufacturing, printing, packaging, food processing, oil & gas, HVAC, water treatment, and other industrial sectors.",
  },
];

export function WhyChoose() {
  return (
    <Section variant="secondary" padding="md" id="why-choose">
      <Container>
        <SectionHeading
          title="Why Choose KITEX TRADING"
          subtitle="Delivering reliable industrial spare parts with professional service and global sourcing capabilities."
          tag="Our Value Proposition"
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((item, idx) => {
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
                  <CardHeader className="flex flex-row items-center gap-4 pb-4">
                    <IconWrapper variant="primary" size="md">
                      <IconComponent className="size-5" />
                    </IconWrapper>
                    <CardTitle className="text-base font-bold text-foreground">
                      {item.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <p className="text-sm text-gray-500 leading-relaxed">
                      {item.description}
                    </p>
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
