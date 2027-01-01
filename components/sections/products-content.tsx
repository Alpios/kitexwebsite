import * as React from "react";
import Image from "next/image";
import {
  CheckCircle2,
  ArrowRight,
  PackageOpen,
  Search,
  Wind,
  Activity,
  Disc,
  Lock,
  Repeat,
  Zap,
  Eye,
  Layers,
  Printer,
  LucideIcon
} from "lucide-react";
import { Container } from "../ui/container";
import { Section } from "../ui/section";
import { Button } from "../ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "../ui/card";
import { IconWrapper } from "../ui/icon-wrapper";
import { productCategories } from "@/data/products";

const iconMap: Record<string, LucideIcon> = {
  Wind,
  Activity,
  Disc,
  Lock,
  Repeat,
  Zap,
  Eye,
  Layers,
  Printer
};

const highlights = [
  "Genuine & Compatible Parts",
  "International Sourcing",
  "Technical Assistance",
  "Fast Quotation Response",
  "Reliable Supply",
];

export function ProductsContent() {
  return (
    <div className="font-sans">
      
      {/* 1. Hero Section */}
      <Section variant="secondary" padding="lg" className="relative max-sm:py-9 overflow-hidden border-b border-border-light bg-secondary-bg">
        <div className="absolute inset-0 pointer-events-none opacity-20" aria-hidden="true">
          <div className="absolute top-0 right-1/4 w-[1px] h-full bg-gray-200" />
          <div className="absolute top-0 left-2/4 w-[1px] h-full bg-gray-200" />
          <div className="absolute top-1/3 left-0 w-full h-[1px] bg-gray-200" />
        </div>
        <Container className="relative z-10 text-center max-w-4xl mx-auto space-y-4 sm:space-y-6">
          <div
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 border border-blue-100 text-primary text-xs font-bold uppercase tracking-wider rounded-sm"
          >
            <PackageOpen className="size-3.5" />
            <span>Product Portfolio</span>
          </div>
          <h1
            className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-foreground"
          >
            Industrial Spare Parts
          </h1>
          <p
            className="text-base sm:text-lg text-gray-500 leading-relaxed max-w-2xl mx-auto"
          >
            KITEX TRADING supplies genuine and high-quality compatible industrial spare parts for a wide range of industries across Qatar. Our extensive sourcing network helps customers obtain reliable components for maintenance, repair, and industrial operations.
          </p>
          <div
            className="flex flex-col sm:flex-row gap-2.5 sm:gap-4 justify-center pt-2"
          >
            <Button href="#catalog" size="lg" variant="primary">
              Browse Catalog
              <ArrowRight className="size-4 ml-1.5" />
            </Button>
            <Button href="/request-quote" size="lg" variant="outline" className="bg-white">
              Request a Quote
            </Button>
          </div>
        </Container>
      </Section>

      {/* 2. Introduction Section */}
      <Section variant="default" padding="md">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Column: Content */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-bold tracking-wider uppercase text-primary block">
                Sourcing Capabilities
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-foreground leading-tight">
                Comprehensive Industrial Spare Parts Solutions
              </h2>
              <div className="w-12 h-1 bg-primary rounded-sm" />
              
              <div className="text-sm sm:text-base text-gray-600 leading-relaxed font-sans">
                <p>
                  KITEX TRADING supplies a wide range of industrial components for multiple industries including manufacturing, printing, packaging, food processing, oil & gas, HVAC, water treatment, and general engineering.
                </p>
              </div>

              {/* Checkmark list */}
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                {highlights.map((hl, idx) => (
                  <li key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-gray-700">
                    <CheckCircle2 className="size-4.5 text-primary shrink-0" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4">
                <Button href="/contact" size="lg" variant="outline">
                  <Search className="size-4 mr-1.5" />
                  Contact Our Team
                </Button>
              </div>
            </div>

            {/* Right Column: Visual Frame */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[420px] aspect-square bg-secondary-bg border border-border-light rounded-sm p-3 shadow-sm bg-white">
                <div className="relative w-full h-full overflow-hidden border border-border-light bg-secondary-bg">
                  <Image
                    src="/images/industrial_hero.png"
                    alt="KITEX TRADING precision bearings, mechanical couplings, and seals"
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 452px) calc(100vw - 60px), 392px"
                  />
                </div>
              </div>
            </div>

          </div>
        </Container>
      </Section>

      {/* 3. Merged Premium Product Catalog Grid Section */}
      <Section variant="secondary" padding="lg" id="catalog" className="scroll-mt-24 bg-secondary-bg border-t border-border-light">
        <Container>
          <div className="text-center max-w-3xl mx-auto mb-7 sm:mb-16 space-y-4">
            <span className="text-xs font-bold tracking-wider uppercase text-primary px-3 py-1 bg-blue-50 border border-blue-100 rounded-sm">
              PRODUCT CATALOG
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-foreground pt-2">
              Industrial Spare Parts We Supply
            </h2>
            <div className="w-12 h-1 bg-primary rounded-sm mx-auto" />
            <p className="text-sm sm:text-base text-gray-500 leading-relaxed font-sans pt-1">
              Explore our comprehensive range of genuine and high-quality compatible industrial spare parts for industrial maintenance, repair, and manufacturing applications across Qatar.
            </p>
          </div>

          <details className="mb-5 rounded-sm border border-border-light bg-white px-4 sm:hidden">
            <summary className="cursor-pointer py-3 text-sm font-semibold text-foreground">
              Jump to a product category
            </summary>
            <ul className="border-t border-border-light pb-2">
              {productCategories.map((item) => (
                <li key={item.slug}>
                  <a href={`#${item.slug}`} className="flex min-h-11 items-center py-2 text-sm font-medium text-primary">
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </details>

          {/* 3-Column Responsive Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8 max-w-6xl mx-auto">
            {productCategories.map((item) => {
              const IconComponent = iconMap[item.iconName] || Wind;
              return (
                <div
                  key={item.id}
                  id={item.slug}
                  tabIndex={-1}
                  className="flex group scroll-mt-24 motion-safe:transition-transform motion-safe:hover:-translate-y-1"
                >
                  <Card className="flex flex-col flex-1 border border-border-light shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden bg-white rounded-sm h-full">
                    
                    {/* Category Image Container */}
                    <div className="relative h-36 sm:h-44 w-full overflow-hidden bg-gray-50 border-b border-border-light">
                      <Image
                        src={item.image}
                        alt={`${item.title} supplied by KITEX TRADING`}
                        fill
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-300 filter brightness-95"
                        sizes="(max-width: 639px) calc(100vw - 34px), (max-width: 1023px) 50vw, 380px"
                      />
                      {/* Blue Tint Overlay on Hover */}
                      <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      
                      {/* Absolute Floating Icon */}
                      <div className="absolute bottom-3 right-3 z-10">
                        <IconWrapper variant="white" size="sm">
                          <IconComponent className="size-4" />
                        </IconWrapper>
                      </div>
                    </div>

                    {/* Content Container */}
                    <CardHeader className="pt-5 pb-2">
                      <CardTitle className="text-base leading-snug font-bold text-foreground sm:min-h-[48px] flex items-center">
                        {item.title}
                      </CardTitle>
                    </CardHeader>
                    
                    <CardContent className="flex-1 flex flex-col justify-between pt-0 pb-5">
                      {/* Concise 20-35 Word Description */}
                      <p className="text-sm sm:text-xs text-gray-500 leading-relaxed font-sans mb-4 sm:mb-6 sm:min-h-[64px]">
                        {item.shortDescription}
                      </p>
                      
                      {/* Actions Footer */}
                      <div className="pt-3 border-t border-gray-100 mt-auto">
                        <Button
                          href={`/request-quote?category=${item.slug}`}
                          size="sm"
                          variant="primary"
                          className="w-full max-sm:min-h-11 text-sm sm:text-xs font-bold py-2 h-auto text-center justify-center"
                        >
                          Request Quote
                        </Button>
                      </div>
                    </CardContent>

                  </Card>
                </div>
              );
            })}
          </div>
        </Container>
      </Section>

    </div>
  );
}
