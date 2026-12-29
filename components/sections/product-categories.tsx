"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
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
import { SectionHeading } from "../ui/section-heading";
import { Card, CardHeader, CardTitle, CardContent } from "../ui/card";
import { Button } from "../ui/button";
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

export function ProductCategories() {
  return (
    <Section variant="secondary" padding="lg" id="product-categories" className="bg-secondary-bg border-y border-border-light/60">
      <Container>
        <SectionHeading
          title="Industrial Spare Parts We Supply"
          subtitle="Explore our comprehensive range of genuine and high-quality compatible industrial spare parts for industrial maintenance, repair, and manufacturing applications across Qatar."
          tag="PRODUCT CATALOG"
          align="center"
        />

        {/* 3-Column Responsive Grid (3 cols x 4 rows layout) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto pt-4">
          {productCategories.map((item, idx) => {
            const IconComponent = iconMap[item.iconName] || Wind;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: 0.02 * idx }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="flex group"
              >
                <Card className="flex flex-col flex-1 border border-border-light shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden bg-white rounded-sm h-full">
                  
                  {/* Category Image Container */}
                  <div className="relative h-44 w-full overflow-hidden bg-gray-50 border-b border-border-light">
                    <Image
                      src={item.image}
                      alt={`${item.title} supplied by KITEX TRADING`}
                      fill
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-300 filter brightness-95"
                      sizes="(max-w-768px) 100vw, (max-w-1200px) 50vw, 380px"
                    />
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
                    <CardTitle className="text-base font-bold text-foreground min-h-[48px] flex items-center">
                      {item.title}
                    </CardTitle>
                  </CardHeader>
                  
                  <CardContent className="flex-1 flex flex-col justify-between pt-0 pb-5">
                    {/* Concise 20-35 Word Description */}
                    <p className="text-xs text-gray-500 leading-relaxed font-sans mb-6 min-h-[64px]">
                      {item.shortDescription}
                    </p>
                    
                    {/* Actions Footer */}
                    <div className="pt-3 border-t border-gray-100 mt-auto">
                      <Button
                        href={`/request-quote?category=${item.slug}`}
                        size="sm"
                        variant="primary"
                        className="w-full text-xs font-bold py-2 h-auto text-center justify-center"
                      >
                        Request Quote
                      </Button>
                    </div>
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
