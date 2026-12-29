"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Award, ShieldCheck, Globe, Zap, ArrowRight } from "lucide-react";
import { Container } from "../ui/container";
import { Button } from "../ui/button";

const trustIndicators = [
  {
    icon: Award,
    title: "25+ Years of Experience in the UAE",
    description: "Deep technical expertise in Gulf industrial supply chains.",
  },
  {
    icon: ShieldCheck,
    title: "Genuine & Compatible Parts",
    description: "100% original OEM brands or verified equivalent spares.",
  },
  {
    icon: Globe,
    title: "International Procurement",
    description: "Global manufacturer partnerships to source obscure codes.",
  },
  {
    icon: Zap,
    title: "Fast Response",
    description: "Expedited quotations and delivery logistics for Doha.",
  },
];

const statistics = [
  { value: "25+", label: "Years of Experience in the UAE" },
  { value: "1000+", label: "Industrial Spare Parts" },
  { value: "Worldwide", label: "Supplier Network" },
  { value: "Fast", label: "Quotation Response" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-white py-16 lg:py-24 border-b border-border-light font-sans">
      {/* Background Accent Grid Lines */}
      <div className="absolute inset-0 pointer-events-none opacity-20" aria-hidden="true">
        <div className="absolute top-0 left-1/4 w-[1px] h-full bg-gray-200" />
        <div className="absolute top-0 left-2/4 w-[1px] h-full bg-gray-200" />
        <div className="absolute top-0 left-3/4 w-[1px] h-full bg-gray-200" />
        <div className="absolute top-1/3 left-0 w-full h-[1px] bg-gray-200" />
        <div className="absolute top-2/3 left-0 w-full h-[1px] bg-gray-200" />
      </div>

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Copy & Actions */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Small Trust Badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 border border-blue-100 text-primary text-xs font-bold uppercase tracking-wider rounded-sm"
            >
              <Award className="size-3.5" />
              <span>25+ Years of Experience in the UAE</span>
            </motion.div>

            {/* Headline */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-tight"
              >
                Industrial Spare Parts <br className="hidden sm:inline" />
                <span className="text-primary">Supplier in Qatar</span>
              </motion.h1>
              
              {/* Supporting Text */}
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-base sm:text-lg text-gray-500 leading-relaxed max-w-2xl"
              >
                Supply genuine and high-quality compatible industrial spare parts for manufacturing, printing, packaging, food processing, oil & gas, HVAC, water treatment, and other industries across Qatar and the Middle East.
              </motion.p>
            </div>

            {/* Call To Actions */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 pt-2"
            >
              <Button href="/request-quote" size="lg" variant="primary">
                Request a Quote
                <ArrowRight className="size-4 ml-1" />
              </Button>
              <Button href="/products" size="lg" variant="outline">
                Browse Products
              </Button>
            </motion.div>

            {/* Statistics Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-border-light pt-8 mt-2"
            >
              {statistics.map((stat, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="text-2xl sm:text-3xl font-black text-primary tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-xs text-gray-500 font-semibold leading-snug">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>

          </div>

          {/* Right Column: Industrial Image */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative w-full max-w-[450px] aspect-[4/5] sm:aspect-square lg:aspect-[4/5] bg-secondary-bg border border-border-light rounded-sm p-4 shadow-md bg-white"
            >
              {/* Image Border/Frame */}
              <div className="relative w-full h-full overflow-hidden border border-border-light bg-secondary-bg">
                <Image
                  src="/images/industrial_hero.png"
                  alt="KITEX TRADING Industrial Spare Parts Collection - bearings, gears, valves"
                  fill
                  priority
                  className="object-cover object-center"
                  sizes="(max-w-768px) 100vw, 450px"
                />
              </div>
            </motion.div>
          </div>

        </div>

        {/* Feature Grid: Trust Indicators */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-border-light/80 pt-16 mt-16 lg:mt-24">
          {trustIndicators.map((indicator, idx) => {
            const IconComponent = indicator.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 * idx }}
                className="flex items-start gap-4"
              >
                <div className="p-2.5 bg-blue-50 border border-blue-100 rounded-sm text-primary shrink-0">
                  <IconComponent className="size-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-foreground">
                    {indicator.title}
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    {indicator.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </Container>
    </section>
  );
}
