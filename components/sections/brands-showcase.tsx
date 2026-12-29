"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Search } from "lucide-react";
import { Container } from "../ui/container";
import { Section } from "../ui/section";
import { SectionHeading } from "../ui/section-heading";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { brandsData } from "@/data/brands";

export function BrandsShowcase() {
  return (
    <Section variant="default" padding="md" id="brands-showcase">
      <Container>
        <SectionHeading
          title="Brands We Support"
          subtitle="We source genuine and high-quality compatible spare parts for equipment from many of the world's leading industrial manufacturers."
          tag="Brand Sourcing"
          align="center"
        />

        {/* 5-Column Responsive Logo Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 max-w-6xl mx-auto mb-8">
          {brandsData.map((brand, idx) => (
            <motion.div
              key={brand.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.3, delay: 0.02 * idx }}
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
              className="flex group"
            >
              <Card className="flex flex-col items-center justify-center p-6 w-full text-center border border-border-light bg-white hover:border-primary/20 hover:shadow-md transition-all duration-200">
                <span className="text-xl font-extrabold tracking-wider text-gray-400 group-hover:text-primary transition-colors duration-300 select-none uppercase font-sans">
                  {brand.logoText}
                </span>
                <span className="text-[9px] text-gray-400 font-semibold mt-1">
                  {brand.name}
                </span>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* B2B Disclaimer Footnote */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-center max-w-3xl mx-auto mb-16 px-4"
        >
          <p className="text-[11px] text-gray-400 italic leading-relaxed">
            Brand names, logos, and trademarks are used only to indicate compatibility and application. KITEX TRADING supplies genuine and compatible spare parts based on customer requirements and is not an authorized distributor or dealer for these manufacturers unless explicitly stated.
          </p>
        </motion.div>

        {/* Additional Information Panel */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <Card className="border border-border-light shadow-sm bg-secondary-bg/50 p-8 md:p-10 rounded-md">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="space-y-3 max-w-xl text-center md:text-left">
                <div className="inline-flex items-center gap-1.5 text-primary text-xs font-bold uppercase tracking-wider">
                  <Search className="size-3.5" />
                  <span>Sourcing Request</span>
                </div>
                <h3 className="text-xl font-extrabold text-foreground tracking-tight">
                  Looking for a Specific Spare Part?
                </h3>
                <p className="text-xs sm:text-sm text-gray-500 leading-relaxed font-sans">
                  If the manufacturer or part number you need is not listed, contact us. Our international sourcing network helps locate difficult-to-find industrial spare parts for a wide range of equipment.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3.5 shrink-0 w-full sm:w-auto">
                <Button href="/request-quote" size="md" variant="primary" className="w-full sm:w-auto">
                  Request a Quote
                  <ArrowRight className="size-4 ml-1.5" />
                </Button>
                <Button href="/products" size="md" variant="outline" className="w-full sm:w-auto bg-white">
                  Browse Products
                </Button>
              </div>
            </div>
          </Card>
        </motion.div>

      </Container>
    </Section>
  );
}
