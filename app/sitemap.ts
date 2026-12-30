import type { MetadataRoute } from "next";
import { SITE_URL } from "@/constants/company";

const publicRoutes = [
  "/",
  "/about",
  "/products",
  "/brands",
  "/services",
  "/contact",
  "/request-quote",
  "/privacy-policy",
  "/terms-and-conditions",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return publicRoutes.map((route) => ({ url: new URL(route, SITE_URL).href }));
}
