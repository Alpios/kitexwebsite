"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Link2,
  Shield,
  Lock,
  Disc,
  Circle,
  Layers,
  Hexagon,
  Repeat,
  RotateCw,
  Menu,
  Activity,
  Wind,
  Cpu,
  Zap,
  Eye,
  RefreshCw,
  Thermometer,
  Grid,
  Printer,
  Package,
  ArrowRight,
  LucideIcon
} from "lucide-react";
import { Container } from "../ui/container";
import { Section } from "../ui/section";
import { SectionHeading } from "../ui/section-heading";
import { Card, CardHeader, CardTitle, CardContent } from "../ui/card";
import { IconWrapper } from "../ui/icon-wrapper";
import { productCategories } from "@/data/products";

const iconMap: Record<string, LucideIcon> = {
  Link2,
  Shield,
  Lock,
  Disc,
  Circle,
  Layers,
  Hexagon,
  Repeat,
  RotateCw,
  Menu,
  Activity,
  Wind,
  Cpu,
  Zap,
  Eye,
  RefreshCw,
  Thermometer,
  Grid,
  Printer,
  Package
};

const featuredConfig = [
  { id: "bearings", title: "Bearings", iconName: "Disc" },
  { id: "mechanical-seals", title: "Mechanical Seals", iconName: "Lock" },
  { id: "oil-seals", title: "Oil Seals", iconName: "Shield" },
  { id: "industrial-couplings", title: "Industrial Couplings", iconName: "Link2" },
  { id: "rubber-products", title: "Rubber Products", iconName: "Layers" },
  { id: "o-rings", title: "O-rings", iconName: "Circle" },
  { id: "belts-and-pulleys", title: "Belts & Pulleys", iconName: "Repeat", sourceIds: ["belts", "pulleys"] },
  { id: "motors-and-drives", title: "Motors & Drives", iconName: "Zap", sourceIds: ["motors", "ac-drives"] },
  { id: "sensors-and-automation", title: "Sensors & Automation", iconName: "Eye", sourceIds: ["sensors", "electrical-components"] },
  { id: "carbon-vanes", title: "Carbon Vanes", iconName: "Activity" },
  { id: "vacuum-pump-parts", title: "Vacuum Pump Parts", iconName: "Wind" },
  { id: "printing-machine-spares", title: "Printing Machine Spare Parts", iconName: "Printer" },
];

export function FeaturedProductCategories() {
  // Resolve data dynamically from products.ts
  const categoriesData = featuredConfig.map((config) => {
    if (config.sourceIds) {
      const matchedParts = config.sourceIds
        .map((sid) => productCategories.find((c) => c.id === sid))
        .filter(Boolean);
      
      // Combine descriptions nicely
      const desc = matchedParts.map((p) => p?.shortDescription).join(" ");
      const img = matchedParts[0]?.image || "/images/category_placeholder.png";

      return {
        id: config.id,
        title: config.title,
        iconName: config.iconName,
        description: desc,
        image: img,
      };
    } else {
      const cat = productCategories.find((c) => c.id === config.id);
      return {
        id: config.id,
        title: config.title,
        iconName: config.iconName,
        description: cat?.shortDescription || "",
        image: cat?.image || "/images/category_placeholder.png",
      };
    }
  });

  return (
    <Section variant="default" padding="md" id="featured-categories">
      <Container>
        <SectionHeading
          title="Featured Product Categories"
          subtitle="Explore a wide range of genuine and high-quality compatible industrial spare parts sourced for maintenance, repair, and industrial applications across Qatar."
          tag="Product Catalog"
          align="center"
        />

        {/* 3-Column Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {categoriesData.map((item, idx) => {
            const IconComponent = iconMap[item.iconName] || Package;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: 0.03 * idx }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="flex group"
              >
                <Card className="flex flex-col flex-1 border border-border-light shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden bg-white">
                  
                  {/* Category Image Container */}
                  <div className="relative h-40 w-full overflow-hidden bg-gray-50 border-b border-border-light">
                    <Image
                      src={item.image}
                      alt={`KITEX TRADING ${item.title} spares`}
                      fill
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-300 filter brightness-95"
                      sizes="(max-w-768px) 100vw, (max-w-1200px) 50vw, 380px"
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
                    <CardTitle className="text-base font-bold text-foreground">
                      {item.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col justify-between pt-0 pb-5">
                    <p className="text-xs text-gray-500 leading-relaxed font-sans flex-1 mb-4">
                      {item.description}
                    </p>
                    
                    {/* Learn More link */}
                    <Link
                      href="/products"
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
