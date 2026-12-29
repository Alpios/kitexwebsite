"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Award,
  ShieldCheck,
  Clock,
  Users,
  TrendingUp,
  Wrench,
  Target,
  Eye,
  CheckCircle2,
  ArrowRight,
  Globe,
  Truck,
  Factory,
  Check,
  Search,
  BookOpen
} from "lucide-react";
import { Container } from "../ui/container";
import { Section } from "../ui/section";
import { SectionHeading } from "../ui/section-heading";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "../ui/card";
import { Button } from "../ui/button";
import { IconWrapper } from "../ui/icon-wrapper";

const companyHighlights = [
  "Industrial Spare Parts Supply",
  "Genuine & Compatible Parts",
  "International Sourcing",
  "Technical Assistance",
  "Fast Response",
  "Customer-Focused Service",
];

const coreValues = [
  {
    icon: ShieldCheck,
    title: "Quality",
    description: "Committed to supplying original and conforming components from trusted manufacturers.",
  },
  {
    icon: Award,
    title: "Integrity",
    description: "Honest and transparent B2B communication in all our pricing and sourcing processes.",
  },
  {
    icon: Clock,
    title: "Reliability",
    description: "Consistent support and dependable delivery schedules to keep your plant operational.",
  },
  {
    icon: Users,
    title: "Customer Focus",
    description: "Tailoring our B2B procurement solutions to meet client-specific industrial needs.",
  },
  {
    icon: TrendingUp,
    title: "Continuous Improvement",
    description: "Constantly expanding our global sourcing network and speed of local response.",
  },
  {
    icon: Wrench,
    title: "Technical Excellence",
    description: "Utilizing deep engineering databases and catalogs to verify compatibility.",
  },
];

const chooseReasons = [
  {
    icon: Wrench,
    title: "Technical Verification",
    description: "We double-check part numbers and specifications before dispatch to prevent compatibility errors.",
  },
  {
    icon: Globe,
    title: "Dynamic Sourcing",
    description: "Our global sourcing reach gets you obsolete or specialized parts from international hubs.",
  },
  {
    icon: Clock,
    title: "Expedited Quotations",
    description: "We understand that downtime is costly, so we respond to RFQs within the shortest possible timeframe.",
  },
  {
    icon: ShieldCheck,
    title: "Verified Supply Conformity",
    description: "We supply 100% genuine products or certified high-quality alternatives according to specifications.",
  },
  {
    icon: Truck,
    title: "On-Time Logistics",
    description: "Dependable shipping and customs clearance for regular maintenance or critical breakdown requirements.",
  },
  {
    icon: Factory,
    title: "Complete Sector Coverage",
    description: "Equipped to supply components across energy, utilities, manufacturing, packaging, and printing sectors.",
  },
];



const commitments = [
  {
    title: "Reliable Supply",
    description: "Establishing buffer capacities and dependable sourcing pipelines for regular spare requirements.",
  },
  {
    title: "Product Quality",
    description: "Strict inspection of items received from global suppliers to verify material and part conforms.",
  },
  {
    title: "Customer Satisfaction",
    description: "Providing responsive communications and engineering consultation for all Qatar operators.",
  },
  {
    title: "Long-Term Relationships",
    description: "Fostering partnerships based on trust, quality, and mutual support.",
  },
  {
    title: "Professional Support",
    description: "Skilled support desk to resolve technical queries, dimensional specs, and cross-references.",
  },
  {
    title: "Continuous Improvement",
    description: "Refining procurement workflows and logistical corridors to reduce lead times.",
  },
];

export function AboutContent() {
  return (
    <div className="font-sans">
      
      {/* 1. Hero Banner */}
      <Section variant="secondary" padding="lg" className="relative overflow-hidden border-b border-border-light bg-secondary-bg">
        <div className="absolute inset-0 pointer-events-none opacity-20" aria-hidden="true">
          <div className="absolute top-0 right-1/4 w-[1px] h-full bg-gray-200" />
          <div className="absolute top-0 left-2/4 w-[1px] h-full bg-gray-200" />
          <div className="absolute top-1/3 left-0 w-full h-[1px] bg-gray-200" />
        </div>
        <Container className="relative z-10 text-center max-w-4xl mx-auto space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 border border-blue-100 text-primary text-xs font-bold uppercase tracking-wider rounded-sm"
          >
            <BookOpen className="size-3.5" />
            <span>Corporate Identity</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-foreground"
          >
            About KITEX TRADING
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base sm:text-lg text-gray-500 leading-relaxed max-w-2xl mx-auto"
          >
            Your trusted industrial spare parts supplier serving businesses across Qatar with reliable sourcing, technical expertise, and responsive customer support.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center pt-2"
          >
            <Button href="/request-quote" size="lg" variant="primary">
              Request a Quote
              <ArrowRight className="size-4 ml-1.5" />
            </Button>
            <Button href="/contact" size="lg" variant="outline" className="bg-white">
              Contact Us
            </Button>
          </motion.div>
        </Container>
      </Section>

      {/* 2. Company Overview */}
      <Section variant="default" padding="md">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Column: Who We Are */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-bold tracking-wider uppercase text-primary block">
                Company Profile
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-foreground leading-tight">
                Who We Are
              </h2>
              <div className="w-12 h-1 bg-primary rounded-sm" />
              
              <div className="text-sm sm:text-base text-gray-600 space-y-4 leading-relaxed font-sans">
                <p>
                  KITEX TRADING is a Doha-based industrial spare parts supplier serving customers across Qatar with reliable sourcing solutions for a wide range of industrial applications.
                </p>
                 <p>
                  With more than 25 years of engineering experience and sourcing expertise, KITEX TRADING supplies genuine and high-quality compatible spare parts for manufacturing, printing, packaging, food processing, oil & gas, HVAC, water treatment, and many other industrial sectors.
                </p>
                <p>
                  Our focus is on helping customers reduce downtime through dependable sourcing, responsive service, and technical assistance in identifying the right replacement components.
                </p>
              </div>

              {/* Highlights */}
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {companyHighlights.map((hl, idx) => (
                  <li key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-gray-700">
                    <CheckCircle2 className="size-4.5 text-primary shrink-0" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4">
                <Button href="/products" size="lg" variant="outline" className="h-auto min-h-12 max-w-full whitespace-normal py-2 text-center">
                  Learn More About Our Products
                  <ArrowRight className="size-4 ml-1.5" />
                </Button>
              </div>
            </div>

            {/* Right Column: Visual Frame */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[420px] aspect-square bg-secondary-bg border border-border-light rounded-sm p-3 shadow-sm bg-white">
                <div className="relative w-full h-full overflow-hidden border border-border-light bg-secondary-bg">
                  <Image
                    src="/images/about_preview.png"
                    alt="KITEX TRADING industrial components schematics"
                    fill
                    className="object-cover object-center"
                    sizes="(max-w-768px) 100vw, 420px"
                  />
                </div>
              </div>
            </div>

          </div>
        </Container>
      </Section>

      {/* 3. Mission & Vision */}
      <Section variant="secondary" padding="md">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            
            {/* Mission Card */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="flex"
            >
              <Card className="flex flex-col flex-1 border border-border-light shadow-sm bg-white p-6 justify-between">
                <div className="space-y-4">
                  <IconWrapper variant="primary" size="md">
                    <Target className="size-5" />
                  </IconWrapper>
                  <CardTitle className="text-xl font-bold text-foreground">Our Mission</CardTitle>
                  <p className="text-sm text-gray-500 leading-relaxed font-sans">
                    Deliver reliable industrial spare parts and sourcing solutions that help customers minimize downtime and improve operational efficiency.
                  </p>
                </div>
              </Card>
            </motion.div>

            {/* Vision Card */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="flex"
            >
              <Card className="flex flex-col flex-1 border border-border-light shadow-sm bg-white p-6 justify-between">
                <div className="space-y-4">
                  <IconWrapper variant="primary" size="md">
                    <Eye className="size-5" />
                  </IconWrapper>
                  <CardTitle className="text-xl font-bold text-foreground">Our Vision</CardTitle>
                  <p className="text-sm text-gray-500 leading-relaxed font-sans">
                    Become one of the most trusted industrial spare parts suppliers in Qatar and the Middle East through quality, reliability, and exceptional customer service.
                  </p>
                </div>
              </Card>
            </motion.div>

          </div>
        </Container>
      </Section>

      {/* 4. Core Values */}
      <Section variant="default" padding="md">
        <Container>
          <SectionHeading
            title="Our Core Values"
            subtitle="The principles that guide our everyday operations, client consultations, and global procurement partnerships."
            tag="Corporate Ethics"
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {coreValues.map((val, idx) => {
              const IconComponent = val.icon;
              return (
                <Card key={idx} className="border border-border-light shadow-sm bg-white flex flex-col justify-between">
                  <CardHeader className="flex flex-row items-center gap-4 pb-3">
                    <IconWrapper variant="primary" size="sm">
                      <IconComponent className="size-4" />
                    </IconWrapper>
                    <CardTitle className="text-base font-bold text-foreground">{val.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="pb-5 pt-0">
                    <CardDescription className="text-xs sm:text-sm text-gray-500 leading-relaxed font-sans">
                      {val.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* 5. Why Customers Choose KITEX */}
      <Section variant="secondary" padding="md">
        <Container>
          <SectionHeading
            title="Why Choose KITEX TRADING"
            subtitle="How we support procurement departments and engineering teams in Doha, Qatar."
            tag="Value Added"
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {chooseReasons.map((reason, idx) => {
              const IconComponent = reason.icon;
              return (
                <motion.div
                  key={idx}
                  whileHover={{ y: -3, transition: { duration: 0.2 } }}
                  className="flex"
                >
                  <Card className="flex flex-col flex-1 border border-border-light bg-white shadow-sm hover:shadow-md transition-shadow duration-200">
                    <CardHeader className="flex flex-row items-center gap-4 pb-3">
                      <IconWrapper variant="secondary" size="sm">
                        <IconComponent className="size-4 text-primary" />
                      </IconWrapper>
                      <CardTitle className="text-sm font-bold text-foreground">{reason.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="pb-5 pt-0 flex-1">
                      <p className="text-xs text-gray-500 leading-relaxed font-sans">
                        {reason.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </Container>
      </Section>



      {/* 7. Our Commitment */}
      <Section variant="secondary" padding="md">
        <Container>
          <SectionHeading
            title="Our Commitment to B2B Excellence"
            subtitle="Standards that KITEX TRADING maintains to guarantee quality and dependability."
            tag="Corporate Guarantee"
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {commitments.map((com, idx) => (
              <div key={idx} className="flex items-start gap-4">
                <div className="flex items-center justify-center size-6 rounded-full bg-blue-50 border border-blue-100 text-primary shrink-0 mt-0.5">
                  <Check className="size-3.5" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-foreground">{com.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed font-sans">{com.description}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 8. Final Call-to-Action */}
      <Section variant="dark" padding="lg" className="relative overflow-hidden bg-primary text-white border-y-0">
        <div className="absolute inset-0 pointer-events-none opacity-10" aria-hidden="true">
          <div className="absolute top-0 right-0 w-80 h-80 border-4 border-white rounded-full translate-x-1/3 -translate-y-1/3" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        </div>
        <Container className="relative z-10 text-center max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-1.5 text-blue-100 text-xs font-bold uppercase tracking-wider">
            <Search className="size-3.5" />
            <span>RFQ Assistance</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
            Need Help Finding the Right Spare Part?
          </h2>
          <p className="text-sm sm:text-base text-blue-100 leading-relaxed max-w-2xl mx-auto font-sans">
            Whether you require genuine replacement parts, compatible alternatives, or assistance sourcing difficult-to-find industrial components, our experienced team is ready to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
            <Button href="/request-quote" size="lg" className="bg-white text-primary hover:bg-gray-100 border border-transparent shadow-md font-bold">
              Request a Quote
              <ArrowRight className="size-4 ml-1.5" />
            </Button>
            <Button href="/contact" size="lg" className="bg-transparent hover:bg-white/10 text-white border border-white font-bold">
              Contact Us
            </Button>
          </div>
        </Container>
      </Section>

    </div>
  );
}
