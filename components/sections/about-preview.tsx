"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Container } from "../ui/container";
import { Section } from "../ui/section";
import { Button } from "../ui/button";

const highlights = [
  "Industrial spare parts supply",
  "International sourcing capabilities",
  "Genuine & high-quality compatible parts",
  "Reliable and supportive service",
  "Long-term customer relationships",
];

export function AboutPreview() {
  return (
    <Section variant="default" padding="md" id="about-preview">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Content */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Section Badge */}
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.4 }}
              className="text-xs font-bold tracking-wider uppercase text-primary mb-2 block"
            >
              About KITEX TRADING
            </motion.span>

            {/* Heading */}
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl md:text-4xl font-bold tracking-tight text-foreground leading-tight"
            >
              Your Trusted Industrial Spare Parts Partner in Qatar
            </motion.h2>

            <div className="w-12 h-1 bg-primary rounded-sm" />

            {/* Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base text-gray-500 leading-relaxed"
            >
              KITEX TRADING supplies genuine and high-quality compatible industrial spare parts for a wide range of industries across Qatar. With more than 25 years of industry experience, we help businesses reduce downtime through reliable sourcing, fast response, and dependable technical support.
            </motion.p>

            {/* Highlights List */}
            <motion.ul
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2"
            >
              {highlights.map((item, idx) => (
                <li key={idx} className="flex items-center gap-2.5 text-sm text-gray-700 font-semibold">
                  <CheckCircle2 className="size-4.5 text-primary shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </motion.ul>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="pt-4"
            >
              <Button href="/about" size="lg" variant="outline">
                Learn More About Us
                <ArrowRight className="size-4 ml-1.5" />
              </Button>
            </motion.div>

          </div>

          {/* Right Column: Image */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative w-full max-w-[420px] aspect-square bg-secondary-bg border border-border-light rounded-sm p-3 shadow-sm bg-white"
            >
              <div className="relative w-full h-full overflow-hidden border border-border-light bg-secondary-bg">
                <Image
                  src="/images/about_preview_refined.png"
                  alt="KITEX TRADING wide range of industrial spare parts - seals, bearings, belts, and fittings"
                  fill
                  className="object-cover object-center"
                  sizes="(max-w-768px) 100vw, 420px"
                />
              </div>
            </motion.div>
          </div>

        </div>
      </Container>
    </Section>
  );
}
