export interface ProductSEO {
  title: string;
  description: string;
  keywords: string[];
}

export interface ProductCategory {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  image: string;
  iconName: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  brand: string;
  partNumber: string;
  description: string;
  specifications: Record<string, string>;
}

export interface Service {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  features: string[];
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
  description: string;
  logoText: string;
  categories: string[];
  image?: string;
}
